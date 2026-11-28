import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Appointment } from '../entities/appointment.entity';
import { Queue } from '../entities/queue.entity';
import { QueueController } from './queue.controller';
import { QueueService } from './queue.service';

@Module({
  imports: [TypeOrmModule.forFeature([Queue, Appointment])],
  controllers: [QueueController],
  providers: [QueueService],
})
export class QueueModule {}