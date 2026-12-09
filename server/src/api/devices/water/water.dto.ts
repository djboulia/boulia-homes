import { ApiProperty } from '@nestjs/swagger';

export class WaterDto {
  @ApiProperty({
    description: 'Device ID',
    example: '1234567890abcdef',
  })
  readonly deviceId!: string;

  @ApiProperty({
    description: 'Water Valve Name',
    example: 'Main Valve',
  })
  readonly name!: string;

  @ApiProperty({
    description: 'Water valve open state',
    example: true,
  })
  readonly open?: boolean;
}

export class SetWaterStateDto {
  @ApiProperty({
    description: 'Water valve open state',
    example: true,
  })
  readonly state!: boolean;
}
