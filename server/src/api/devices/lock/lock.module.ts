import { Module } from '@nestjs/common';
import { LockController } from './lock.controller';
import { LockService } from './lock.service';
import { SmartthingsService } from 'src/vendors/smartthings/smartthings.service';
import { KwiksetService } from 'src/vendors/kwikset/kwikset.service';
import { AuthModule } from 'src/api/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [LockController],
  providers: [LockService, SmartthingsService, KwiksetService],
  exports: [LockService],
})
export class LockModule {}
