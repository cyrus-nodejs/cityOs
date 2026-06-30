// apps/api/src/analytics/analytics.controller.ts

import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiTags,
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { AnalyticsService } from './analytics.service';

@ApiTags("Analytics")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({
  path: "analytics",
  version: "1",
})
export class AnalyticsController {
  constructor(
    private readonly analytics: AnalyticsService,
  ) {}

  @Get("dashboard")
  dashboard() {
    return this.analytics.dashboard();
  }
}