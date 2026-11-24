import { Module } from '@nestjs/common';
import { CameraController } from './camera.controller';
import { CameraService } from './camera.service';
import { BlinkService } from 'src/vendors/blink/blink.service';
import { AuthModule } from 'src/api/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [CameraController],
  providers: [CameraService, BlinkService],
  exports: [CameraService],
})
export class CameraModule {}
