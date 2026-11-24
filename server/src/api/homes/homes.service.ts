import { Injectable } from '@nestjs/common';
import { HomeDto } from './homes.dto';
import * as fs from 'fs';
import { ConfigService } from '@nestjs/config';
import path from 'path';
import { CameraService } from '../devices/camera/camera.service';
import { WaterService } from '../devices/water/water.service';
import { GarageService } from '../devices/garage/garage.service';
import { LockService } from '../devices/lock/lock.service';
import { ThermostatService } from '../devices/thermostat/thermostat.service';
import { CameraDto } from '../devices/camera/camera.dto';
import { LockDto } from '../devices/lock/lock.dto';
import { ThermostatDto } from '../devices/thermostat/thermostat.dto';
import { WaterDto } from '../devices/water/water.dto';
import { GarageDoorDto } from '../devices/garage/garage.dto';

type DeviceInfo = {
  deviceId: string;
  name: string;
  type: string;
};

type Location = {
  id: string;
  name: string;
  cameras?: DeviceInfo[];
  thermostats?: DeviceInfo[];
  garages?: DeviceInfo[];
  locks?: DeviceInfo[];
  waterValves?: DeviceInfo[];
};

type HomeData = {
  id: string;
  name: string;
  locations: Location[];
};

@Injectable()
export class HomeService {
  private homesFile: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly cameraService: CameraService,
    private readonly garageService: GarageService,
    private readonly lockService: LockService,
    private readonly thermostatService: ThermostatService,
    private readonly waterService: WaterService,
  ) {
    if (!this.configService.get<string>('HOMES_FILE')) {
      throw new Error('HOMES_FILE must be set in environment variables');
    }

    this.homesFile = this.configService.get<string>('HOMES_FILE')!;
  }

  private async loadAllDevices() {
    const promises = [
      this.cameraService.getAll(),
      this.garageService.getAll(),
      this.lockService.getAll(),
      this.thermostatService.getAll(),
      this.waterService.getAll(),
    ];

    const results = await Promise.allSettled(promises);

    return {
      cameras: (results[0].status === 'fulfilled'
        ? results[0].value
        : []) as CameraDto[],
      garages: (results[1].status === 'fulfilled'
        ? results[1].value
        : []) as GarageDoorDto[],
      locks: (results[2].status === 'fulfilled'
        ? results[2].value
        : []) as LockDto[],
      thermostats: (results[3].status === 'fulfilled'
        ? results[3].value
        : []) as ThermostatDto[],
      waterValves: (results[4].status === 'fulfilled'
        ? results[4].value
        : []) as WaterDto[],
    };
  }

  async getAll(): Promise<HomeDto[]> {
    // for now, we just read from the home.json file
    // but in the future we could read from a db or other service
    const homesFilePath = path.join(__dirname, '../../../', this.homesFile);
    const homesData = fs.readFileSync(homesFilePath, 'utf-8');
    const homes = JSON.parse(homesData) as HomeData[];

    const { cameras, garages, locks, thermostats, waterValves } =
      await this.loadAllDevices();

    // fill out the device details for each home/location
    const homeDto: HomeDto[] = homes.map((home) => {
      const locations = home.locations.map((location) => {
        const locationCameras = location.cameras
          ?.map((device) =>
            cameras?.find((camera) => camera.deviceId === device.deviceId),
          )
          .filter((camera) => camera !== undefined);

        const locationGarages = location.garages
          ?.map((device) =>
            garages?.find((garage) => garage.deviceId === device.deviceId),
          )
          .filter((garage) => garage !== undefined);

        const locationLocks = location.locks
          ?.map((device) =>
            locks?.find((lock) => lock.deviceId === device.deviceId),
          )
          .filter((lock) => lock !== undefined);

        const locationThermostats = location.thermostats
          ?.map((device) =>
            thermostats?.find(
              (thermostat) => thermostat.deviceId === device.deviceId,
            ),
          )
          .filter((thermostat) => thermostat !== undefined);

        const locationWaterValves = location.waterValves
          ?.map((device) =>
            waterValves?.find((valve) => valve.deviceId === device.deviceId),
          )
          .filter((valve) => valve !== undefined);

        return {
          id: location.id,
          name: location.name,
          cameras: locationCameras,
          garages: locationGarages,
          locks: locationLocks,
          thermostats: locationThermostats,
          waterValves: locationWaterValves,
        };
      });

      return {
        id: home.id,
        name: home.name,
        locations: locations,
      };
    });

    return homeDto;
  }
}
