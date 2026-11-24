import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { WaterService } from './water.service';
import { SetWaterStateDto, WaterDto } from './water.dto';
import { ApiBearerAuth, ApiBody, ApiOkResponse } from '@nestjs/swagger';
import { AuthGuard } from 'src/api/auth/auth.guard';

@Controller('api/devices/water')
@UseGuards(AuthGuard)
@ApiBearerAuth('Bearer')
export class WaterController {
  constructor(private readonly waterService: WaterService) {}

  @Get()
  @ApiOkResponse({ type: WaterDto, description: 'List of water devices' })
  async getAll(): Promise<WaterDto[]> {
    const valves = await this.waterService.getAll();

    return valves;
  }

  @Post(':deviceId/open')
  @ApiBody({ type: SetWaterStateDto })
  setState(
    @Param('deviceId') deviceId: string,
    @Body() open: SetWaterStateDto,
  ): Promise<boolean | null> {
    const { state } = open;
    return this.waterService.setDeviceState(deviceId, state);
  }
}
