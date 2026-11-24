import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CameraService } from './camera.service';
import { CameraDto, SetMotionStateDto, SetNetworkStateDto } from './camera.dto';
import { ApiBearerAuth, ApiBody, ApiOkResponse } from '@nestjs/swagger';
import { AuthGuard } from 'src/api/auth/auth.guard';

@Controller('api/devices/cameras')
@UseGuards(AuthGuard)
@ApiBearerAuth('Bearer')
export class CameraController {
  constructor(private readonly cameraService: CameraService) {}

  @Get()
  @ApiOkResponse({ type: CameraDto, description: 'List of cameras' })
  getAll(): Promise<CameraDto[]> {
    return this.cameraService.getAll();
  }

  @Post('networks/:networkId/arm')
  @ApiBody({ type: SetNetworkStateDto })
  setState(
    @Param('networkId') networkId: number,
    @Body() arm: SetNetworkStateDto,
  ): Promise<boolean | null> {
    const { state } = arm;
    return this.cameraService.setNetworkState(networkId, state);
  }

  @Post(':cameraId/motion')
  @ApiBody({ type: SetMotionStateDto })
  setMotionState(
    @Param('cameraId') cameraId: string,
    @Body() motion: SetMotionStateDto,
  ): Promise<boolean | null> {
    const { motion: motionEnabled } = motion;
    return this.cameraService.setMotionState(cameraId, motionEnabled);
  }
}
