import { Injectable } from '@nestjs/common';
import { NestService } from 'src/vendors/nest/nest.service';
import { ThermostatDto } from './thermostat.dto';
import { NestThermostatMode } from 'src/vendors/nest/nest-api';

@Injectable()
export class ThermostatService {
  constructor(private readonly nestService: NestService) {}

  async getAll(): Promise<ThermostatDto[]> {
    const nest = await this.nestService.getThermostats();
    const thermostats = nest.map((device) => {
      return {
        ...device,
        deviceId: device.id,
        mode: device.mode as NestThermostatMode,
      };
    });

    return thermostats;
  }

  async setMode(deviceId: string, mode: NestThermostatMode): Promise<unknown> {
    return this.nestService.setMode(deviceId, mode);
  }

  async setHeatTemperature(deviceId: string, tempF: number): Promise<unknown> {
    return this.nestService.setHeatTemperature(deviceId, tempF);
  }

  async setCoolTemperature(deviceId: string, tempF: number): Promise<unknown> {
    return this.nestService.setCoolTemperature(deviceId, tempF);
  }

  async setEcoMode(deviceId: string, on: boolean): Promise<unknown> {
    return this.nestService.setEcoMode(deviceId, on);
  }
}
