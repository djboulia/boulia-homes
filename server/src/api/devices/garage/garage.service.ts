import { Injectable } from '@nestjs/common';
import { GarageDoorDto } from './garage.dto';
import { MerossService } from 'src/vendors/meross/meross.service';

@Injectable()
export class GarageService {
  constructor(private readonly merossService: MerossService) {}

  async getAll(): Promise<GarageDoorDto[]> {
    const garages = await this.merossService.getAll();

    const garagesDto = garages.map((device) => {
      return {
        deviceId: device.id,
        name: device.name,
        online: device.online,
        open: device.open,
      };
    });

    return garagesDto;
  }

  async setDeviceState(
    deviceId: string,
    open: boolean,
  ): Promise<boolean | null> {
    return this.merossService.setDeviceState(deviceId, open);
  }
}
