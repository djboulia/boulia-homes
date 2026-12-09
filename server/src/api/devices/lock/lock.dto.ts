import { ApiProperty } from '@nestjs/swagger';

export class LockDto {
  @ApiProperty({
    description: 'Device ID',
    example: '1234567890abcdef',
  })
  readonly deviceId!: string;

  @ApiProperty({
    description: 'Lock Name',
    example: 'Front Door Lock',
  })
  readonly name!: string;

  @ApiProperty({
    description: 'Lock open state',
    example: true,
  })
  readonly open?: boolean;
}

export class SetLockStateDto {
  @ApiProperty({
    description: 'Lock open state',
    example: true,
  })
  readonly state!: boolean;
}
