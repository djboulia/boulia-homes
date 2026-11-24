import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import MerossCloud from 'meross-cloud';

export enum Status {
  ONLINE = 1,
  LOADING = 2,
  ERROR = 3,
}

export type MerossGarageDoor = {
  id: string;
  name: string;
  online: boolean;
  open?: boolean;
};

// Meross API response types
type MerossDeviceStatus = {
  channel: number;
  open: number;
  lmTime: number;
};

type MerossAllData = {
  all: {
    digest: {
      garageDoor: MerossDeviceStatus[];
    };
  };
};

@Injectable()
export class MerossService implements OnModuleInit, OnModuleDestroy {
  private meross: MerossCloud;
  private garageDoors: MerossGarageDoor[] = [];
  private status: Status = Status.LOADING;

  constructor(private readonly configService: ConfigService) {
    if (
      !this.configService.get<string>('MEROSS_EMAIL') ||
      !this.configService.get<string>('MEROSS_PASSWORD')
    ) {
      throw new Error(
        'MEROSS_EMAIL and MEROSS_PASSWORD must be set in environment variables',
      );
    }
  }

  private addGarageDoor(id: string, name: string, online: boolean) {
    const existing = this.garageDoors.find((door) => door.id === id);

    if (!existing) {
      this.garageDoors.push({ id, name, online });
      return;
    }

    existing.name = name;
    existing.online = online;
  }

  private updateGarageDoor(id: string, open: boolean) {
    const existing = this.garageDoors.find((door) => door.id === id);

    if (existing) {
      existing.open = open;
    }
  }

  private getStatusMessage(): string {
    switch (this.status) {
      case Status.ONLINE:
        return 'Meross server is initialized';
      case Status.LOADING:
        return 'Meross server is not yet initialized';
      case Status.ERROR:
      default:
        return 'Meross server has an error';
    }
  }

  onModuleInit() {
    const options = {
      email: this.configService.get<string>('MEROSS_EMAIL') ?? '',
      password: this.configService.get<string>('MEROSS_PASSWORD') ?? '',
      logger: undefined, // console.log // You can provide a console.log here for debug, but it generates a lot of output
    };

    this.meross = new MerossCloud(options);

    this.meross.on('deviceInitialized', (deviceId, deviceDef, device) => {
      console.log('New device ' + deviceId + ': ' + JSON.stringify(deviceDef));
      this.addGarageDoor(
        deviceDef.uuid,
        deviceDef.devName,
        deviceDef.onlineStatus === 1,
      );

      device.on('connected', () => {
        console.log('Meross: device ' + deviceId + ' connected');

        device.getSystemAllData((err, res: MerossAllData) => {
          const status = res?.all?.digest?.garageDoor?.[0];

          console.log('All-Data: ' + JSON.stringify(status));
          this.updateGarageDoor(deviceDef.uuid, status.open === 1);
        });
      });

      device.on('close', (error: string) => {
        console.log('Meross: device ' + deviceId + ' closed: ' + error);
      });

      device.on('error', (error: string) => {
        console.log('Meross: device ' + deviceId + ' error: ' + error);
      });

      device.on('reconnect', () => {
        console.log('Meross: device ' + deviceId + ' reconnected');
      });

      device.on(
        'data',
        (namespace, payload: { state: MerossDeviceStatus[] }) => {
          console.log(
            'Meross: status change ' +
              deviceId +
              ' ' +
              namespace +
              ' - data: ' +
              JSON.stringify(payload),
          );

          // We only care about garage door status updates here
          if (namespace !== 'Appliance.GarageDoor.State') {
            return;
          }

          const open = payload?.state?.[0]?.open;

          console.log(
            'Meross: garage door status update state: ' +
              open +
              ' for device ' +
              deviceId,
          );
          this.updateGarageDoor(deviceId, open === 1);
        },
      );
    });

    this.meross.connect((error: any, devices: number) => {
      if (error) {
        console.log('connect error: ' + error);
        this.status = Status.ERROR;
        return;
      }

      console.log('number of devices: ' + JSON.stringify(devices));
      if (this.garageDoors.length === devices) {
        console.log('Meross devices initialized');
        this.status = Status.ONLINE;
      }
    });
  }

  onModuleDestroy() {
    if (this.meross) {
      console.log('Disconnecting from Meross Cloud...');
      this.meross.disconnectAll(true);
    }
  }

  async getAll(): Promise<MerossGarageDoor[]> {
    return new Promise((resolve, reject) => {
      if (this.status !== Status.ONLINE) {
        reject(new Error(this.getStatusMessage()));
        return;
      }

      resolve(this.garageDoors);
    });
  }

  async setDeviceState(id: string, open: boolean): Promise<boolean | null> {
    console.log(
      'Meross: setDeviceState for device ' + id + ' to open: ' + open,
    );
    return new Promise((resolve, reject) => {
      if (this.status !== Status.ONLINE) {
        reject(new Error(this.getStatusMessage()));
        return;
      }

      const existing = this.garageDoors.find((door) => door.id === id);
      if (existing && existing.open === open) {
        // If the device is already in the desired state, resolve immediately
        // Sending a request to Meross when the device is already in the desired state can
        // cause it to get stuck in a loading state, so we avoid sending the command in that case
        console.log(
          'Meross: device ' + id + ' is already in desired state: ' + open,
        );
        resolve(open);
        return;
      }

      const device = this.meross.getDevice(id);

      if (!device) {
        const msg = 'could not find garage door ' + id;
        console.log(msg);
        reject(new Error(msg));
        return;
      }

      device.controlGarageDoor(1, open, (err) => {
        if (err) {
          reject(err);
          return;
        }

        // add a listener waiting for command to complete before returning
        this.meross.once('data', (deviceId, payload) => {
          console.log(
            'meross open: ' + deviceId + ' data: ' + JSON.stringify(payload),
          );
          if (deviceId === id) {
            resolve(open);
          }
        });
      });
    });
  }
}
