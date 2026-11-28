import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch,
  Query, Request, UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UpdateQueueStatusDto } from './update-queue-status.dto';
import { QueueService } from './queue.service';

@Controller('queue')
@UseGuards(JwtAuthGuard, RolesGuard)
export class QueueController {
  constructor(private queueService: QueueService) {}

  @Get()
  @Roles('Admin', 'Receptionist')
  findAll(@Query('date') date?: string) {
    return this.queueService.findAll(date);
  }

  @Get('mine')
  @Roles('Patient')
  findMine(@Request() req: any) {
    return this.queueService.findMine(req.user.id);
  }

  @Get(':id')
  @Roles('Admin', 'Receptionist')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.queueService.findOne(id);
  }

  @Patch(':id/status')
  @Roles('Admin', 'Receptionist')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateQueueStatusDto,
  ) {
    return this.queueService.updateStatus(id, dto);
  }

  @Delete(':id')
  @Roles('Admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.queueService.remove(id);
  }
}