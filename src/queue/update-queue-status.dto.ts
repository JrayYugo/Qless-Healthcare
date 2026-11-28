import { IsEnum } from 'class-validator';
import { QueueStatus } from '../entities/queue.entity';

export class UpdateQueueStatusDto {
  @IsEnum(QueueStatus)
  queueStatus: QueueStatus;
}