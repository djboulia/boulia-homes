import { ApiProperty } from '@nestjs/swagger';

export class GarageDoorDto {
  @ApiProperty({
    description: 'Device ID',
    example: '1234567890abcdef',
  })
  readonly deviceId!: string;

  @ApiProperty({
    description: 'Garage Door Name',
    example: 'Double Door',
  })
  readonly name!: string;

  @ApiProperty({
    description: 'Garage door online state',
    example: true,
  })
  readonly online!: boolean;

  @ApiProperty({
    description: 'Garage door open state',
    example: true,
  })
  readonly open?: boolean;
}

export class SetStateDto {
  @ApiProperty({
    description: 'Garage door open state',
    example: true,
  })
  readonly state!: boolean;
}
