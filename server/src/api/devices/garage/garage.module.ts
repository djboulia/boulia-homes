import { Module } from '@nestjs/common';
import { GarageService } from './garage.service';
import { GarageController } from './garage.controller';
import { MerossService } from 'src/vendors/meross/meross.service';
import { AuthModule } from 'src/api/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [GarageController],
  providers: [GarageService, MerossService],
  exports: [GarageService],
})
export class GarageModule {}
