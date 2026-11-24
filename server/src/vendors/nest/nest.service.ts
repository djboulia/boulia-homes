import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestApi, NestThermostatMode } from 'src/vendors/nest/nest-api';
import { NestThermostat } from 'src/vendors/nest/nest-device';
import { toCelsius } from 'src/lib/temp';

@Injectable()
export class NestService implements OnModuleInit {
  private nestApi: NestApi | undefined = undefined;
  private readonly projectId: string | undefined = undefined;

  constructor(private readonly configService: ConfigService) {
    if (
      !this.configService.get<string>('NEST_CLIENT_ID') ||
      !this.configService.get<string>('NEST_CLIENT_SECRET') ||
      !this.configService.get<string>('NEST_REFRESH_TOKEN') ||
      !this.configService.get<string>('NEST_PROJECT_ID') ||
      !this.configService.get<string>('NEST_PUBSUB_TOPIC')
    ) {
      throw new Error(
        'NEST_CLIENT_ID, NEST_CLIENT_SECRET, NEST_REFRESH_TOKEN, NEST_PROJECT_ID, and NEST_PUBSUB_TOPIC must be set in environment variables',
      );
    }
    this.nestApi = new NestApi(
      this.configService.get<string>('NEST_CLIENT_ID')!,
      this.configService.get<string>('NEST_CLIENT_SECRET')!,
      this.configService.get<string>('NEST_PROJECT_ID')!,
      this.configService.get<string>('NEST_REFRESH_TOKEN')!,
      this.configService.get<string>('NEST_PUBSUB_TOPIC')!,
    );
  }

  onModuleInit() {
    // initialize the Nest API client on startup by fetching the device list
    void this.nestApi!.getDeviceList();
  }

  async getThermostats(): Promise<NestThermostat[]> {
    const thermostats = await this.nestApi!.getThermostats();
    return thermostats;
  }

  async setMode(deviceId: string, mode: NestThermostatMode): Promise<unknown> {
    return this.nestApi!.setMode(deviceId, mode);
  }

  async setHeatTemperature(deviceId: string, tempF: number): Promise<unknown> {
    const tempCelsius = toCelsius(tempF);
    console.log('temp ' + tempF + ', celsius=', tempCelsius);

    return this.nestApi!.setHeatTemperature(deviceId, tempCelsius);
  }

  async setCoolTemperature(deviceId: string, tempF: number): Promise<unknown> {
    const tempCelsius = toCelsius(tempF);
    console.log('temp ' + tempF + ', celsius=', tempCelsius);

    return this.nestApi!.setCoolTemperature(deviceId, tempCelsius);
  }

  async setEcoMode(deviceId: string, on: boolean): Promise<unknown> {
    return this.nestApi!.setEcoMode(deviceId, on ? 'MANUAL_ECO' : 'OFF');
  }
}
