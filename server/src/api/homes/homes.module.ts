import { Module } from '@nestjs/common';
import { HomeService } from './homes.service';
import { HomeController } from './homes.controller';
import { WaterModule } from '../devices/water/water.module';
import { CameraModule } from '../devices/camera/camera.module';
import { GarageModule } from '../devices/garage/garage.module';
import { LockModule } from '../devices/lock/lock.module';
import { ThermostatModule } from '../devices/thermostat/thermostat.module';
import { AuthModule } from 'src/api/auth/auth.module';

@Module({
  imports: [
    CameraModule,
    GarageModule,
    LockModule,
    ThermostatModule,
    WaterModule,
    AuthModule,
  ],
  controllers: [HomeController],
  providers: [HomeService],
})
export class HomeModule {}
