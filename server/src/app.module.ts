import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { ThermostatModule } from './api/devices/thermostat/thermostat.module';
import { GarageModule } from './api/devices/garage/garage.module';
import { WaterModule } from './api/devices/water/water.module';
import { LockModule } from './api/devices/lock/lock.module';
import { CameraModule } from './api/devices/camera/camera.module';
import { HomeModule } from './api/homes/homes.module';
import { AuthModule } from './api/auth/auth.module';
import { UsersModule } from './users/users.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes ConfigService available everywhere without repeated imports
    }),
    ThermostatModule,
    GarageModule,
    WaterModule,
    LockModule,
    CameraModule,
    HomeModule,
    AuthModule,
    UsersModule,
    ServeStaticModule.forRoot({
      // Adjust the path relative to your NestJS dist/src folder to find Vue's dist folder
      rootPath: join(__dirname, '..', '..', 'client', 'dist'),
      // Exclude your backend API routes from being intercepted by the static server
      exclude: ['/api/*wildcard'],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
