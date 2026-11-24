import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SmartThings } from 'smartthings-node';

export type SmartThingsLock = {
  id: string;
  name: string;
  locked: boolean | null;
  batteryLevel: number | null;
};

type SmartThingsDevice = {
  deviceId: string;
  name: string;
  label: string;
};

type SmartThingsDeviceList = {
  items: SmartThingsDevice[];
};

type SmartThingsLockStatus = {
  components: {
    main: {
      lock: {
        supportedUnlockDirections: { value: null };
        supportedLockValues: { value: null };
        lock: {
          value: string;
          timestamp: string;
        };
        supportedLockCommands: { value: null };
      };
      battery: {
        quantity: { value: null };
        battery: {
          value: 40;
          unit: string;
          timestamp: string;
        };
        type: { value: null };
      };
    };
  };
};

@Injectable()
export class SmartthingsService implements OnModuleInit {
  private smartThings: SmartThings;

  constructor(private readonly configService: ConfigService) {
    if (!this.configService.get<string>('SMARTTHINGS_ACCESS_TOKEN')) {
      throw new Error(
        'SMARTTHINGS_ACCESS_TOKEN must be set in environment variables',
      );
    }
  }

  onModuleInit() {
    this.smartThings = new SmartThings(
      this.configService.get<string>('SMARTTHINGS_ACCESS_TOKEN')!,
    );
  }

  private async getLockStatus(
    deviceId: string,
  ): Promise<SmartThingsLockStatus> {
    const status = (await this.smartThings.devices.getDeviceStatus(
      deviceId,
    )) as SmartThingsLockStatus;
    return status;
  }

  async getAll(): Promise<SmartThingsLock[]> {
    const deviceList = (await this.smartThings.devices.listDevicesByCapability(
      'lock',
    )) as SmartThingsDeviceList;
    console.log(deviceList);
    const items = deviceList.items;
    console.log('items', JSON.stringify(items));

    const locks = items.map(async (item) => {
      const status = await this.getLockStatus(item.deviceId).catch((err) => {
        console.error('Error getting status for device', item.deviceId, err);
        return null;
      });

      console.log('Lock status for', item.label, JSON.stringify(status));
      return {
        id: item.deviceId,
        name: item.label,
        locked:
          status?.components.main.lock.lock.value === 'locked'
            ? true
            : status?.components.main.lock.lock.value === 'unlocked'
              ? false
              : null,
        batteryLevel: status?.components.main.battery.battery.value
          ? status.components.main.battery.battery.value
          : null,
      };
    });

    return Promise.all(locks);
  }

  async setDeviceState(id: string, locked: boolean): Promise<boolean | null> {
    const command = {
      commands: [
        {
          component: 'main',
          capability: 'lock',
          command: locked ? 'lock' : 'unlock',
          arguments: [] as never[],
        },
      ],
    };

    await this.smartThings.devices
      .executeDeviceCommand(id, command as never)
      .catch((e) => {
        console.error('error ', e);
        throw e;
      });

    return true;
  }
}
