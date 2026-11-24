import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { GarageService } from './garage.service';
import { GarageDoorDto, SetStateDto } from './garage.dto';
import { ApiBearerAuth, ApiBody, ApiOkResponse } from '@nestjs/swagger';
import { AuthGuard } from 'src/api/auth/auth.guard';

@Controller('api/devices/garages')
@UseGuards(AuthGuard)
@ApiBearerAuth('Bearer')
export class GarageController {
  constructor(private readonly garageService: GarageService) {}

  @Get()
  @ApiOkResponse({ type: GarageDoorDto, description: 'List of garages' })
  getAll(): Promise<GarageDoorDto[]> {
    return this.garageService.getAll();
  }

  @Post(':deviceId/open')
  @ApiBody({ type: SetStateDto })
  setState(
    @Param('deviceId') deviceId: string,
    @Body() open: SetStateDto,
  ): Promise<boolean | null> {
    const { state } = open;
    return this.garageService.setDeviceState(deviceId, state);
  }
}
