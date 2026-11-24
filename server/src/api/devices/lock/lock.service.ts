import { Injectable } from '@nestjs/common';
import { KwiksetService } from 'src/vendors/kwikset/kwikset.service';
import { SmartthingsService } from 'src/vendors/smartthings/smartthings.service';

import { LockDto } from './lock.dto';

@Injectable()
export class LockService {
  constructor(
    private readonly smartthingsService: SmartthingsService,
    private readonly kwiksetService: KwiksetService,
  ) {}

  async getAll(): Promise<LockDto[]> {
    const stLocks = await this.smartthingsService.getAll();
    const stLockDto = stLocks.map((lock) => ({
      deviceId: lock.id,
      name: lock.name,
      locked: lock.locked,
      batteryLevel: lock.batteryLevel,
    }));

    const ksLocks = await this.kwiksetService.getAll();
    const ksLockDto = ksLocks.map((lock) => ({
      deviceId: lock.id,
      name: lock.name,
      locked: lock.locked,
      batteryLevel: lock.batteryLevel,
    }));

    return [...stLockDto, ...ksLockDto];
  }

  async setDeviceState(
    deviceId: string,
    open: boolean,
  ): Promise<boolean | null> {
    // figure out which service to use

    const stLocks = await this.smartthingsService.getAll();
    const stLock = stLocks.find((lock) => lock.id === deviceId);
    if (stLock) {
      return this.smartthingsService.setDeviceState(deviceId, open);
    }

    const ksLocks = await this.kwiksetService.getAll();
    const ksLock = ksLocks.find((lock) => lock.id === deviceId);
    if (ksLock) {
      return this.kwiksetService.setDeviceState(deviceId, open);
    }

    console.error(`Lock with deviceId ${deviceId} not found`);
    return null;
  }
}
