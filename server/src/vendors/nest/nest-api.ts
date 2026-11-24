import { PubSub } from '@google-cloud/pubsub/build/src/pubsub';
import { ThrottledFetchJson } from 'src/lib/throttledfetch';
import {
  getThermostats,
  NestDevice,
  NestDeviceUpdate,
  NestThermostat,
  processDeviceUpdate,
} from './nest-device';
import { nestUrlCommand, nestUrlList, nestUrlRefresh } from './nest-urls';

export enum NestThermostatMode {
  HEAT = 'HEAT',
  COOL = 'COOL',
  OFF = 'OFF',
}

export type NestTokenResponse = {
  access_token: string;
  expires_in: number;
};

export type NestThermostatDeviceListResponse = {
  devices: NestDevice[];
};

type PubSubMessage = {
  data: string;
  attributes: { [key: string]: string };
  ack: () => void;
};

/**
 * The Nest API has a few quirks that make it useful to have a wrapper class
 * This class will manage the refresh token and access token lifecycle
 * It also automatically throttles requests to the API to stay under the free tier limit
 */
export class NestApi {
  private accessToken: string | undefined = undefined;
  private expireTime = 0;
  private throttler = new ThrottledFetchJson(5); // limit to 5 calls per minute
  private devices: NestDevice[] | undefined = undefined;

  constructor(
    private readonly clientId: string,
    private readonly clientSecret: string,
    private readonly projectId: string,
    private readonly refreshToken: string,
    private readonly pubSubTopic: string,
  ) {}

  private async refreshAccessToken() {
    // refresh the token - call fetch directly since we don't need to throttle this call
    return fetch(
      nestUrlRefresh(this.clientId, this.clientSecret, this.refreshToken),
      {
        method: 'POST',
      },
    );
  }

  private async validateAccessToken() {
    if (this.accessToken && Date.now() < this.expireTime) {
      console.log(
        'nest access token still valid, expires in ' +
          Math.floor((this.expireTime - Date.now()) / 60000) +
          ' minutes.',
      );
      return this.accessToken;
    }

    if (this.accessToken) {
      // prior init call created an accessToken, but it's now expired
      console.log('nest access token expired, refreshing');
    } else {
      console.log('nest access token not set, fetching new token');
    }

    const res = await this.refreshAccessToken();

    const result = (await res.json()) as NestTokenResponse;

    this.accessToken = result.access_token;
    this.expireTime = Date.now() + result.expires_in * 1000;
  }

  private listenForUpdates(subscriptionNameOrId: string) {
    // remember the start time so we can compare against it for
    // future updates from the Pub/Sub stream; this avoids processing any
    // updates that were sent before we started listening
    const startTime = new Date();

    const pubsub = new PubSub();
    const subscription = pubsub.subscription(subscriptionNameOrId);

    // Receive callbacks for new thermostat updates
    const messageHandler = (msg: any) => {
      const message = msg as PubSubMessage;
      const deviceUpdate = JSON.parse(message.data) as NestDeviceUpdate;
      processDeviceUpdate(this.devices!, deviceUpdate, startTime);

      // "Ack" (acknowledge) the message so it is not redelivered
      message.ack();
    };

    // Receive callbacks for errors
    subscription.on('message', messageHandler);
    subscription.on('error', (error) => {
      console.error(`Received pub/sub error ${subscriptionNameOrId}:`, error);
    });

    console.log(
      `Listening for messages on subscription ${subscriptionNameOrId}...`,
    );
  }

  /**
   * Get the list of devices from the Nest API. This will return all devices,
   *
   * @returns a list of nest devices
   */
  async getDeviceList(): Promise<NestDevice[]> {
    // only fetch the device list if we don't have it already
    //  we will get updates from the Pub/Sub stream, so we only need to fetch it once
    if (this.devices) return this.devices;

    await this.validateAccessToken();

    const options = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + this.accessToken,
      },
    };

    const result = (await this.throttler.get(
      nestUrlList(this.projectId),
      options,
    )) as NestThermostatDeviceListResponse;

    // start listening for updates from the Pub/Sub stream
    this.listenForUpdates(this.pubSubTopic);

    console.log('NestServer.getAll: deviceList call complete: ', result);

    this.devices = result.devices;
    return this.devices;
  }

  async getThermostats(): Promise<NestThermostat[]> {
    const devices = await this.getDeviceList();

    return getThermostats(devices);
  }

  /**
   * Return a promise for a command object to set traits on the device
   *
   * @param {String} deviceId
   * @param {String} command
   * @param {Object} params
   */
  private async command(
    deviceId: string,
    command: string,
    params: Record<string, any>,
  ) {
    await this.validateAccessToken();

    const url = nestUrlCommand(this.projectId, deviceId);
    const data = {
      command: command,
      params: params,
    } as unknown as BodyInit;

    const headers = {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + this.accessToken,
    };

    return this.throttler.post(url, data, headers);
  }

  async setMode(deviceId: string, mode: NestThermostatMode) {
    return await this.command(
      deviceId,
      'sdm.devices.commands.ThermostatMode.SetMode',
      {
        mode: mode,
      },
    );
  }

  async setHeatTemperature(deviceId: string, temperatureC: number) {
    return await this.command(
      deviceId,
      'sdm.devices.commands.ThermostatTemperatureSetpoint.SetHeat',
      {
        heatCelsius: temperatureC,
      },
    );
  }

  async setCoolTemperature(deviceId: string, temperatureC: number) {
    return await this.command(
      deviceId,
      'sdm.devices.commands.ThermostatTemperatureSetpoint.SetCool',
      {
        coolCelsius: temperatureC,
      },
    );
  }

  async setEcoMode(deviceId: string, eco: 'MANUAL_ECO' | 'OFF') {
    return await this.command(
      deviceId,
      'sdm.devices.commands.ThermostatEco.SetMode',
      {
        mode: eco,
      },
    );
  }
}
