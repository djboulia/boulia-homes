import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'User name',
    example: 'johndoe@example.com',
  })
  readonly username: string;
  @ApiProperty({
    description: 'User password',
    example: 'P@ssw0rd!',
  })
  readonly password: string;
}
