import { Module } from '@nestjs/common';
import { WaterController } from './water.controller';
import { WaterService } from './water.service';
import { FloByMoenService } from 'src/vendors/flobymoen/flobymoen.service';
import { AuthModule } from 'src/api/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [WaterController],
  providers: [WaterService, FloByMoenService],
  exports: [WaterService],
})
export class WaterModule {}
