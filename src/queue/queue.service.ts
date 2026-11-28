import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment, AppointmentStatus } from '../entities/appointment.entity';
import { Queue, QueueStatus } from '../entities/queue.entity';
import { UpdateQueueStatusDto } from './update-queue-status.dto';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(Queue) private queueRepo: Repository<Queue>,
    @InjectRepository(Appointment) private appointmentRepo: Repository<Appointment>,
  ) {}

  findAll(date?: string) {
    return this.queueRepo.find({
      where: date ? { queueDate: date } : {},
      relations: { appointment: { patient: true, doctor: true } },
      order: { queueDate: 'ASC', queueNumber: 'ASC' },
    });
  }

  // A patient's own queue entries
  findMine(patientId: number) {
    return this.queueRepo.find({
      where: { appointment: { patientId } },
      relations: { appointment: { doctor: true } },
      order: { queueDate: 'ASC', queueNumber: 'ASC' },
    });
  }

  async findOne(id: number) {
    const entry = await this.queueRepo.findOne({
      where: { queueId: id },
      relations: { appointment: { patient: true, doctor: true } },
    });
    if (!entry) throw new NotFoundException(`Queue entry ${id} not found`);
    return entry;
  }

  async updateStatus(id: number, dto: UpdateQueueStatusDto) {
    const entry = await this.findOne(id);
    const changes: Record<string, any> = { queueStatus: dto.queueStatus };

    if (dto.queueStatus === QueueStatus.Called) {
      changes.timeCalled = new Date();
      if (!entry.timeCheckedIn) changes.timeCheckedIn = new Date();
    }
    await this.queueRepo.update(id, changes);

    if (dto.queueStatus === QueueStatus.Completed) {
      await this.appointmentRepo.update(entry.appointmentId, {
        status: AppointmentStatus.Completed,
      });
    }
    return this.findOne(id);
  }

  async remove(id: number) {
    const entry = await this.findOne(id);
    await this.queueRepo.remove(entry);
    return { message: `Queue entry ${id} deleted` };
  }
}