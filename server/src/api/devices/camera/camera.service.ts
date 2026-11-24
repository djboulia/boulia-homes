import { Injectable } from '@nestjs/common';
import { CameraDto } from './camera.dto';
import { BlinkService } from 'src/vendors/blink/blink.service';

@Injectable()
export class CameraService {
  constructor(private readonly blinkService: BlinkService) {}

  async getAll(): Promise<CameraDto[]> {
    const cameras = await this.blinkService.getAll();

    const cameraDtos = cameras.map((camera) => {
      return {
        name: camera.name,
        networkName: camera.networkName,
        online: camera.online,
        cameraId: camera.id,
        networkId: camera.networkId,
        temperature: camera.temperature,
        armed: camera.armed,
        motionEnabled: camera.motionEnabled,
        deviceId: camera.id,
      };
    });
    return cameraDtos;
  }

  async setNetworkState(
    networkId: number,
    arm: boolean,
  ): Promise<boolean | null> {
    return this.blinkService.setNetworkState(networkId, arm);
  }

  async setMotionState(
    cameraId: string,
    motionEnabled: boolean,
  ): Promise<boolean | null> {
    return this.blinkService.setMotionState(cameraId, motionEnabled);
  }
}
