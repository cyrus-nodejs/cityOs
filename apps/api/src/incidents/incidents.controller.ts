// apps/api/src/incidents/incidents.controller.ts

import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { IncidentsService } from './incidents.service';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { UpdateIncidentStatusDto } from './dto/update-incident-status.dto';
import { AssignIncidentDto } from './dto/assign-incident.dto';

@ApiTags('Incidents')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({
  path: 'incidents',
  version: '1',
})
export class IncidentsController {
  constructor(
    private readonly incidentsService: IncidentsService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create incident',
  })
  create(
    @Req() req: any,
    @Body() dto: CreateIncidentDto,
  ) {
    return this.incidentsService.create(
      req.user.sub,
      dto,
    );
  }

  @Get()
  @ApiOperation({
    summary: 'Get all incidents',
  })
  findAll() {
    return this.incidentsService.findAll();
  }

  @Get('dashboard')
  @ApiOperation({
    summary: 'Dashboard statistics',
  })
  dashboard() {
    return this.incidentsService.dashboard();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get incident details',
  })
  findOne(
    @Param('id') id: string,
  ) {
    return this.incidentsService.findOne(id);
  }

  @Patch(':id/status')
  @ApiOperation({
    summary: 'Update incident status',
  })
  updateStatus(
    @Req() req: any,
    @Param('id') id: string,
    @Body()
    dto: UpdateIncidentStatusDto,
  ) {
    return this.incidentsService.updateStatus(
      id,
      dto,
      req.user.role,
    );
  }

  @Post(':id/assign')
  @ApiOperation({
    summary: 'Assign incident',
  })
  assign(
    @Req() req: any,
    @Param('id') id: string,
    @Body() dto: AssignIncidentDto,
  ) {
    return this.incidentsService.assign(
      id,
      dto,
      req.user.role,
    );
  }
}