import { Module } from '@nestjs/common';
import { ThermostatService } from './thermostat.service';
import { ThermostatController } from './thermostat.controller';
import { NestService } from 'src/vendors/nest/nest.service';
import { AuthModule } from 'src/api/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [ThermostatController],
  providers: [ThermostatService, NestService],
  exports: [ThermostatService],
})
export class ThermostatModule {}
