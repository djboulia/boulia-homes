import { ApiProperty } from '@nestjs/swagger';

export class CameraDto {
  @ApiProperty({
    description: 'Device ID',
    example: '1234567890abcdef',
  })
  readonly deviceId!: string;

  @ApiProperty({
    description: 'Camera Name',
    example: 'Front Door',
  })
  readonly name!: string;

  @ApiProperty({
    description: 'Network Name',
    example: 'Home Network',
  })
  readonly networkName!: string;

  @ApiProperty({
    description: 'Camera ID',
    example: 12345,
  })
  readonly cameraId!: string;

  @ApiProperty({
    description: 'Network ID',
    example: 12345,
  })
  readonly networkId!: number;

  @ApiProperty({
    description: 'Camera armed state',
    example: true,
  })
  readonly armed!: boolean;

  @ApiProperty({
    description: 'Temperature',
    example: 72,
  })
  readonly temperature!: number;

  @ApiProperty({
    description: 'Camera online state',
    example: true,
  })
  readonly online!: boolean;

  @ApiProperty({
    description: 'Camera motion enabled',
    example: true,
  })
  readonly motionEnabled!: boolean;
}

export class SetNetworkStateDto {
  @ApiProperty({
    description: 'Camera armed state',
    example: true,
  })
  readonly state!: boolean;
}

export class SetMotionStateDto {
  @ApiProperty({
    description: 'Camera motion enabled state',
    example: true,
  })
  readonly motion!: boolean;
}
