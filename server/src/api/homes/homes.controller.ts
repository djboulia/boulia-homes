import { Controller, Get, UseGuards } from '@nestjs/common';
import { HomeDto } from './homes.dto';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import { HomeService } from './homes.service';
import { AuthGuard } from 'src/api/auth/auth.guard';

@Controller('api/homes')
@ApiBearerAuth('Bearer')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @UseGuards(AuthGuard)
  @Get()
  @ApiOkResponse({ type: HomeDto, description: 'List of homes' })
  getAll(): Promise<HomeDto[]> {
    return this.homeService.getAll();
  }
}
