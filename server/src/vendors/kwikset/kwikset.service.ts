import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { KwiksetHalo } from 'local_modules/kwikset-halo';
import { Device, Lock } from 'local_modules/kwikset-halo/types';

export type KwiksetLock = {
  id: string;
  name: string;
  locked: boolean | null;
  batteryLevel: number | null;
};

export type KwiksetDevice = Device;

@Injectable()
export class KwiksetService implements OnModuleInit {
  private kwiksetHalo: KwiksetHalo;

  constructor(private readonly configService: ConfigService) {
    if (
      !this.configService.get<string>('KWIKSET_HALO_EMAIL') ||
      !this.configService.get<string>('KWIKSET_HALO_PASSWORD')
    ) {
      throw new Error(
        'KWIKSET_HALO_EMAIL and KWIKSET_HALO_PASSWORD must be set in environment variables',
      );
    }
  }

  async onModuleInit() {
    const credentials = await KwiksetHalo.login(
      this.configService.get<string>('KWIKSET_HALO_EMAIL')!,
      this.configService.get<string>('KWIKSET_HALO_PASSWORD')!,
    );

    if (!credentials) {
      throw new Error('Failed to login to Kwikset Halo');
    }

    this.kwiksetHalo = new KwiksetHalo(credentials);
  }

  async getAll(): Promise<KwiksetLock[]> {
    const devices: KwiksetLock[] = [];
    const homes = await this.kwiksetHalo.getHomes();

    for (const home of homes) {
      const locks = await this.kwiksetHalo.getDevices(home.homeid);

      for (const lock of locks) {
        // console.log('found lock ', lock);
        devices.push({
          id: lock.deviceid,
          name: lock.devicename,
          locked:
            lock.lockstatus === 'Locked'
              ? true
              : lock.lockstatus === 'Unlocked'
                ? false
                : null,
          batteryLevel: lock.batterypercentage,
        });
      }
    }
    return devices;
  }

  async setDeviceState(id: string, locked: boolean): Promise<boolean | null> {
    const result = await this.kwiksetHalo
      .setLockState(id, locked)
      .catch((e) => {
        console.error('halo lock error ', e);
        throw e;
      });
    console.log('halo lock result ', result);
    return result;
  }
}
