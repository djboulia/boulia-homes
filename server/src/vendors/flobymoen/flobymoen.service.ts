import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Flo from 'homebridge-flobymoen/flomain';

type FloByMoenDevice = {
  deviceid: string;
  name: string;
  valveCurrentState: string | null;
};

export type FloWaterValve = {
  id: string;
  name: string;
  open: boolean;
};

@Injectable()
export class FloByMoenService implements OnModuleInit {
  private initialized = false;
  private flo: Flo;

  constructor(private readonly configService: ConfigService) {
    if (
      !this.configService.get<string>('FLO_EMAIL') ||
      !this.configService.get<string>('FLO_PASSWORD')
    ) {
      throw new Error(
        'FLO_EMAIL and FLO_PASSWORD must be set in environment variables',
      );
    }

    const config = {
      auth: {
        username: this.configService.get<string>('FLO_EMAIL')!,
        password: this.configService.get<string>('FLO_PASSWORD')!,
      },
    };

    const logger = {
      info: console.log,
      debug: (...args) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        if (this.configService.get<string>('FLO_DEBUG')) console.debug(...args);
      },
      error: console.error,
    };

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
    this.flo = new Flo(logger as any, config, undefined, console.debug);
  }

  async onModuleInit() {
    console.log('flo initialization starting');

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const initResult = await this.flo.init().catch((err: any) => {
      console.log('Error initializing flo: ', err);
      return false;
    });

    if (!initResult) {
      return;
    }

    // only call discoverDevices() once... multiple
    // calls will continue adding to the flo_devices array
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const discoverResult = await this.flo.discoverDevices().catch((err) => {
      console.error('Error discovering flo devices', err);
      return false;
    });

    if (!discoverResult) {
      return;
    }

    // finally, start polling for device updates
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    this.flo.startPollingProcess();

    this.initialized = true;
    console.log('flo initialization complete');
  }

  async getAll(): Promise<FloWaterValve[]> {
    return new Promise((resolve, reject) => {
      if (!this.initialized) {
        reject(new Error('FloByMoenService not initialized'));
      }

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      console.log('flo devices discovered', this.flo.flo_devices);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      const devices = this.flo.flo_devices.map((device: FloByMoenDevice) => {
        console.log(
          `Device: ${device.name} (${device.deviceid}) - Valve State: ${device.valveCurrentState}`,
        );
        return {
          id: device.deviceid,
          name: device.name,
          open:
            device.valveCurrentState === 'open'
              ? true
              : device.valveCurrentState === 'closed'
                ? false
                : null,
        };
      }) as FloWaterValve[];

      resolve(devices);
    });
  }

  async setDeviceState(id: string, open: boolean) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
    const result = await this.flo
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      .setValve(id, open ? 'open' : 'closed')
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      .catch((err) => {
        console.error('Error setting valve state for device', id, err);
        return null;
      });

    return result ? open : null;
  }
}
