import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { LockService } from './lock.service';
import { LockDto, SetLockStateDto } from './lock.dto';
import { ApiBearerAuth, ApiBody, ApiOkResponse } from '@nestjs/swagger';
import { AuthGuard } from 'src/api/auth/auth.guard';

@Controller('api/devices/locks')
@UseGuards(AuthGuard)
@ApiBearerAuth('Bearer')
export class LockController {
  constructor(private readonly lockService: LockService) {}

  @Get()
  @ApiOkResponse({ type: LockDto, description: 'List of locks' })
  getAll(): Promise<LockDto[]> {
    return this.lockService.getAll();
  }

  @Post(':deviceId/lock')
  @ApiBody({ type: SetLockStateDto })
  setState(
    @Param('deviceId') deviceId: string,
    @Body() lock: SetLockStateDto,
  ): Promise<boolean | null> {
    const { state } = lock;
    return this.lockService.setDeviceState(deviceId, state);
  }
}
