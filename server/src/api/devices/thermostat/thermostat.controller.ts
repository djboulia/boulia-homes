import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ThermostatService } from './thermostat.service';
import { ThermostatDto } from './thermostat.dto';
import { SetModeDto, SetTemperatureDto, SetEcoModeDto } from './thermostat.dto';
import { ApiBearerAuth, ApiBody, ApiOkResponse } from '@nestjs/swagger';
import { AuthGuard } from 'src/api/auth/auth.guard';

@Controller('api/devices/thermostats')
@UseGuards(AuthGuard)
@ApiBearerAuth('Bearer')
export class ThermostatController {
  constructor(private readonly thermostatService: ThermostatService) {}

  @Get()
  @ApiOkResponse({ type: ThermostatDto, description: 'List of thermostats' })
  getAll(): Promise<ThermostatDto[]> {
    return this.thermostatService.getAll();
  }

  @Post(':deviceId/setMode')
  @ApiBody({ type: SetModeDto })
  setMode(
    @Param('deviceId') deviceId: string,
    @Body() args: SetModeDto,
  ): Promise<unknown> {
    const { mode } = args;
    return this.thermostatService.setMode(deviceId, mode);
  }

  @Post(':deviceId/setHeatTemperature')
  @ApiBody({ type: SetTemperatureDto })
  setHeatTemperature(
    @Param('deviceId') id: string,
    @Body() body: SetTemperatureDto,
  ): Promise<unknown> {
    const { temperatureF } = body;
    return this.thermostatService.setHeatTemperature(id, temperatureF);
  }

  @Post(':deviceId/setCoolTemperature')
  @ApiBody({ type: SetTemperatureDto })
  setCoolTemperature(
    @Param('deviceId') id: string,
    @Body() body: SetTemperatureDto,
  ): Promise<unknown> {
    const { temperatureF } = body;
    return this.thermostatService.setCoolTemperature(id, temperatureF);
  }

  @Post(':deviceId/setEcoMode')
  @ApiBody({ type: SetEcoModeDto })
  setEcoMode(
    @Param('deviceId') id: string,
    @Body() body: SetEcoModeDto,
  ): Promise<unknown> {
    const { on } = body;
    return this.thermostatService.setEcoMode(id, on);
  }
}
