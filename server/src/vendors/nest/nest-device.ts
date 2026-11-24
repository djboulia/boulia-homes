import { toFahrenheit } from 'src/lib/temp';

const TYPE_THERMOSTAT = 'sdm.devices.types.THERMOSTAT';

const TRAIT_ECO = 'sdm.devices.traits.ThermostatEco';
const TRAIT_TEMP = 'sdm.devices.traits.Temperature';
const TRAIT_HVAC = 'sdm.devices.traits.ThermostatHvac';
const TRAIT_MODE = 'sdm.devices.traits.ThermostatMode';
const TRAIT_SET_POINT = 'sdm.devices.traits.ThermostatTemperatureSetpoint';

const KEY_TEMP_AMBIENT = 'ambientTemperatureCelsius';

const PARAM_HEAT = 'heatCelsius';
const PARAM_COOL = 'coolCelsius';

const VAL_MANUAL_ECO = 'MANUAL_ECO';

export type NestDeviceUpdate = {
  eventId: string;
  timestamp: string;
  resourceUpdate: {
    name: string;
    traits?: { [key: string]: any };
    events?: { [key: string]: any };
  };
};

export type NestDevice = {
  id: string;
  name: string;
  type: string;
  traits: Record<string, Record<string, any>>;
  parentRelations?: {
    parent: string;
    displayName: string;
  }[];
};

export type NestThermostat = {
  id: string;
  name: string;
  parentName: string | undefined;
  temperature: number;
  mode: string;
  targetTemperature: number | null; // can be null if thermostat is off or eco mode is on
  status: string;
  eco: boolean;
  ecoHeat: number;
  ecoCool: number;
};

const findDevice = function (
  devices: NestDevice[],
  deviceName: string,
): NestDevice | undefined {
  return devices?.find((device) => device.name === deviceName);
};

const isTraitUpdate = function (message: NestDeviceUpdate): boolean {
  return message.resourceUpdate.traits !== undefined;
};

const isNewerThan = function (
  message: NestDeviceUpdate,
  lastUpdatedAt: Date,
): boolean {
  const messageDate = new Date(message.timestamp);
  return messageDate.getTime() > lastUpdatedAt.getTime();
};

const isValidUpdate = function (
  devices: NestDevice[],
  message: NestDeviceUpdate,
  lastUpdatedAt: Date,
): boolean {
  const deviceName = message.resourceUpdate.name;

  // is the message timestamp newer than the last update we have for the device?
  if (!isNewerThan(message, lastUpdatedAt)) {
    console.log(
      'skipping message: message timestamp is not newer than current device data : ',
      { message: message.timestamp, device: lastUpdatedAt },
      message,
    );
    return false;
  }

  // only process messages that are a traits update
  // there are other possible types such as events, but for now we only care about traits updates
  if (!isTraitUpdate(message)) {
    console.log('skipping message: missing deviceName or traits', message);
    return false;
  }

  // is it for a device we recognize?
  const device = findDevice(devices, deviceName);
  if (!device) {
    console.log('skipping message: device not found: ' + deviceName, message);
    return false;
  }

  console.log('message is for device ', JSON.stringify(device, null, 2));

  // if we made it here, the message is valid and we should process it
  return true;
};

/**
 * Process a resource update message from the Pub/Sub API and update
 * the corresponding device in our list
 *
 * @param deviceList - the current list of devices we have stored
 * @param updatedDevice - the updated device information from the Pub/Sub message
 */
const updateDevices = function (
  deviceList: NestDevice[],
  updatedDevice: NestDeviceUpdate,
): void {
  const deviceName = updatedDevice.resourceUpdate.name;
  const device = deviceList.find((d) => d.name === deviceName);

  if (!device) {
    console.error('Device not found for update: ' + deviceName);
    return;
  }

  console.log('device before update: ', JSON.stringify(device, null, 2));

  // update the device traits with the new information from the message
  if (!updatedDevice.resourceUpdate.traits) {
    console.log('no traits in update message, skipping device update');
    return;
  }

  device.traits = {
    ...device.traits,
    ...updatedDevice.resourceUpdate.traits,
  };

  console.log('device after update: ', JSON.stringify(device, null, 2));
};

export const processDeviceUpdate = function (
  devices: NestDevice[],
  deviceUpdate: NestDeviceUpdate,
  lastUpdatedAt: Date,
): void {
  if (isValidUpdate(devices, deviceUpdate, lastUpdatedAt)) {
    console.log(`Processing message: ${JSON.stringify(deviceUpdate)}`);
    updateDevices(devices, deviceUpdate);
  }
};

const isEcoMode = function (device: NestDevice): boolean {
  // console.log('eco ', deviceInfo.traits[TRAIT_ECO]);

  return device.traits[TRAIT_ECO].mode === VAL_MANUAL_ECO;
};

const ecoHeat = function (device: NestDevice): number {
  // console.log('eco ', device.traits[TRAIT_ECO]);

  const eco = device.traits[TRAIT_ECO] as Record<string, number>;
  return toFahrenheit(eco[PARAM_HEAT]);
};

const ecoCool = function (device: NestDevice): number {
  // console.log('eco ', device.traits[TRAIT_ECO]);

  const eco = device.traits[TRAIT_ECO] as Record<string, number>;
  return toFahrenheit(eco[PARAM_COOL]);
};

const getTemperature = function (device: NestDevice): number {
  // console.log('device info ', device);

  const temp = device.traits[TRAIT_TEMP] as Record<string, number>;
  return toFahrenheit(temp[KEY_TEMP_AMBIENT]);
};

const getTemperatureSetPoint = function (device: NestDevice): number | null {
  // console.log('device info ', device);

  const temp = device.traits[TRAIT_SET_POINT] as Record<string, number>;

  if (temp[PARAM_HEAT]) {
    return toFahrenheit(temp[PARAM_HEAT]);
  } else if (temp[PARAM_COOL]) {
    return toFahrenheit(temp[PARAM_COOL]);
  }

  return null;
};

const getHvacStatus = function (device: NestDevice): string {
  // console.log('device info ', device);

  const hvac = device.traits[TRAIT_HVAC] as Record<string, string>;
  const val = hvac.status;
  return val;
};

const getMode = function (device: NestDevice): string {
  // console.log('device info ', deviceInfo);

  const val = device.traits[TRAIT_MODE] as any as Record<string, string>;
  return val.mode;
};

/**
 * Convert the raw device information from the Nest API into a more usable format
 *
 * @param device NestDevice object from the API
 * @returns NestThermostat object with simplified and formatted data
 */
const getThermostatData = function (device: NestDevice): NestThermostat {
  return {
    id: device.name.split('/').pop()!,
    name: device.traits['sdm.devices.traits.Info'].customName as string,
    parentName: device.parentRelations?.[0]?.displayName,
    temperature: getTemperature(device),
    mode: getMode(device),
    targetTemperature: getTemperatureSetPoint(device),
    status: getHvacStatus(device),
    eco: isEcoMode(device),
    ecoHeat: ecoHeat(device),
    ecoCool: ecoCool(device),
  };
};

export const getThermostats = function (
  devices: NestDevice[],
): NestThermostat[] {
  const thermostats = devices
    .filter((device) => device.type === TYPE_THERMOSTAT)
    .map((device) => {
      console.log('device', device);
      console.log('availableModes ', device.traits[TRAIT_ECO]);

      return getThermostatData(device);
    });
  return thermostats;
};
