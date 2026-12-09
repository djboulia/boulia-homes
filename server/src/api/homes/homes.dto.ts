import { ApiProperty } from '@nestjs/swagger';
import { CameraDto } from '../devices/camera/camera.dto';
import { LockDto } from '../devices/lock/lock.dto';
import { ThermostatDto } from '../devices/thermostat/thermostat.dto';
import { WaterDto } from '../devices/water/water.dto';
import { GarageDoorDto } from '../devices/garage/garage.dto';

export class LocationDto {
  @ApiProperty({
    description: 'Location ID',
    example: '1234567890abcdef',
  })
  readonly id!: string;

  @ApiProperty({
    description: 'Location Name',
    example: 'First Floor',
  })
  readonly name!: string;

  @ApiProperty({
    description: 'Location Cameras',
    example: CameraDto,
  })
  cameras?: CameraDto[];

  @ApiProperty({
    description: 'Location Garages',
    example: GarageDoorDto,
  })
  readonly garages?: GarageDoorDto[];

  @ApiProperty({
    description: 'Location Locks',
    example: LockDto,
  })
  readonly locks?: LockDto[];

  @ApiProperty({
    description: 'Location Thermostats',
    example: ThermostatDto,
  })
  readonly thermostats?: ThermostatDto[];

  @ApiProperty({
    description: 'Location Water Valves',
    example: WaterDto,
  })
  readonly waterValves?: WaterDto[];
}

export class HomeDto {
  @ApiProperty({
    description: 'Home ID',
    example: '1234567890abcdef',
  })
  readonly id!: string;

  @ApiProperty({
    description: 'Home Name',
    example: 'My Sweet Home',
  })
  readonly name!: string;

  @ApiProperty({
    description: 'Home locations',
    example: LocationDto,
  })
  readonly locations!: LocationDto[];
}
