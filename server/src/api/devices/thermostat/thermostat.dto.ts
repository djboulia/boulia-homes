import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { NestThermostatMode } from 'src/vendors/nest/nest-api';

export class ThermostatDto {
  @ApiProperty({
    description: 'Device ID',
    example: '1234567890abcdef',
  })
  readonly deviceId!: string;

  @ApiProperty({
    description: 'Thermostat Name',
    example: 'Living Room Thermostat',
  })
  readonly name!: string;

  @ApiProperty({
    description: 'Thermostat Parent Name',
    example: 'Second Floor',
  })
  readonly parentName?: string;

  @ApiProperty({
    description: 'Thermostat Temperature in Fahrenheit',
    example: 72,
  })
  readonly temperature!: number;

  @ApiProperty({
    description: 'Thermostat Target Temperature in Fahrenheit',
    example: 72,
  })
  readonly targetTemperature!: number | null;

  @ApiProperty({
    enum: NestThermostatMode,
    description: 'The mode to set the thermostat to',
    example: 'HEAT',
  })
  @IsEnum(NestThermostatMode)
  readonly mode!: NestThermostatMode;

  @ApiProperty({
    description: 'Current HVAC status',
    example: 'HEATING',
  })
  readonly status!: string;

  @ApiProperty({
    description: 'Thermostat eco mode',
    example: true,
  })
  readonly eco!: boolean;

  @ApiProperty({
    description: 'Thermostat Eco heat temperature in Fahrenheit',
    example: 68,
  })
  readonly ecoHeat!: number;

  @ApiProperty({
    description: 'Thermostat Eco cool temperature in Fahrenheit',
    example: 76,
  })
  readonly ecoCool!: number;
}

export enum DeviceTypes {
  THERMOSTAT = 'THERMOSTAT',
}

export class SetModeDto {
  @ApiProperty({
    enum: NestThermostatMode,
    description: 'The mode to set the thermostat to',
    example: 'HEAT',
  })
  @IsEnum(NestThermostatMode)
  readonly mode!: NestThermostatMode;
}

export class SetTemperatureDto {
  @ApiProperty({
    description: 'The temperature to set the thermostat to in Fahrenheit',
    example: 72,
  })
  readonly temperatureF!: number;
}

export class SetEcoModeDto {
  @ApiProperty({
    description: 'Whether to turn eco mode on or off',
    example: true,
  })
  readonly on!: boolean;
}
