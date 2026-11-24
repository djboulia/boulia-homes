import { Injectable } from '@nestjs/common';
import {
  FloByMoenService,
  FloWaterValve,
} from 'src/vendors/flobymoen/flobymoen.service';
import { WaterDto } from './water.dto';

@Injectable()
export class WaterService {
  constructor(private readonly floByMoenService: FloByMoenService) {}

  async getAll(): Promise<WaterDto[]> {
    const valves = await this.floByMoenService.getAll();
    const waterDtos: WaterDto[] = valves.map((device: FloWaterValve) => {
      return {
        deviceId: device.id,
        name: device.name,
        open: device.open,
      };
    });

    return [...waterDtos];
  }

  async setDeviceState(
    deviceId: string,
    open: boolean,
  ): Promise<boolean | null> {
    return this.floByMoenService.setDeviceState(deviceId, open);
  }
}
