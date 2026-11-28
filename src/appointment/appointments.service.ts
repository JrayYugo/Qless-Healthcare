import {
  BadRequestException, ConflictException, ForbiddenException,
  Injectable, NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment, AppointmentStatus } from '../entities/appointment.entity';
import { Doctor, DoctorStatus } from '../entities/doctor.entity';
import { Patient } from '../entities/patient.entity';
import { Queue, QueueStatus } from '../entities/queue.entity';
import { CreateAppointmentDto } from './create-appointment.dto';
import { UpdateAppointmentDto } from './update-appointment.dto';

type AuthUser = { id: number; role: string };

const today = () => new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD, local time

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment) private appointmentRepo: Repository<Appointment>,
    @InjectRepository(Queue) private queueRepo: Repository<Queue>,
    @InjectRepository(Doctor) private doctorRepo: Repository<Doctor>,
    @InjectRepository(Patient) private patientRepo: Repository<Patient>,
  ) {}

  async create(dto: CreateAppointmentDto, user: AuthUser) {
    let patientId: number;
    if (user.role === 'Patient') {
      patientId = user.id;
    } else {
      if (!dto.patientId) {
        throw new BadRequestException('patientId is required when booking as staff');
      }
      patientId = dto.patientId;
      const patient = await this.patientRepo.findOne({ where: { patientId } });
      if (!patient) throw new NotFoundException(`Patient ${patientId} not found`);
    }

    const doctor = await this.doctorRepo.findOne({ where: { doctorId: dto.doctorId } });
    if (!doctor) throw new NotFoundException(`Doctor ${dto.doctorId} not found`);
    if (doctor.status !== DoctorStatus.Available) {
      throw new BadRequestException('Doctor is not available');
    }
    if (dto.appointmentDate < today()) {
      throw new BadRequestException('appointmentDate cannot be in the past');
    }

    let saved: Appointment;
    try {
      saved = await this.appointmentRepo.save(
        this.appointmentRepo.create({
          patientId,
          doctorId: dto.doctorId,
          staffId: user.role === 'Patient' ? undefined : user.id,
          appointmentDate: dto.appointmentDate,
          appointmentTime: dto.appointmentTime,
          reasonForVisit: dto.reasonForVisit,
        }),
      );
    } catch (e) {
      this.handleDuplicate(e);
    }

    // Every new appointment joins the queue for its date
    await this.queueRepo.save(
      this.queueRepo.create({
        appointmentId: saved.appointmentId,
        queueDate: saved.appointmentDate,
        queueNumber: await this.nextQueueNumber(saved.appointmentDate),
      }),
    );

    return this.findOne(saved.appointmentId, user);
  }

  findAll(user: AuthUser) {
    return this.appointmentRepo.find({
      where: user.role === 'Patient' ? { patientId: user.id } : {},
      relations: { patient: true, doctor: true, queue: true },
      order: { appointmentDate: 'DESC', appointmentTime: 'ASC' },
    });
  }

  async findOne(id: number, user: AuthUser) {
    const appointment = await this.appointmentRepo.findOne({
      where: { appointmentId: id },
      relations: { patient: true, doctor: true, queue: true },
    });
    if (!appointment) throw new NotFoundException(`Appointment ${id} not found`);
    if (user.role === 'Patient' && appointment.patientId !== user.id) {
      throw new ForbiddenException('You can only access your own appointments');
    }
    return appointment;
  }

  async update(id: number, dto: UpdateAppointmentDto, user: AuthUser) {
    const appointment = await this.findOne(id, user);

    if (
      user.role === 'Patient' &&
      dto.status &&
      dto.status !== AppointmentStatus.Cancelled
    ) {
      throw new ForbiddenException('Patients can only cancel an appointment');
    }
    if (
      appointment.status === AppointmentStatus.Completed ||
      appointment.status === AppointmentStatus.Cancelled
    ) {
      throw new BadRequestException(
        `A ${appointment.status} appointment can no longer be changed`,
      );
    }
    if (dto.appointmentDate && dto.appointmentDate < today()) {
      throw new BadRequestException('appointmentDate cannot be in the past');
    }

    const changes: Record<string, any> = { ...dto };
    if (user.role !== 'Patient') changes.staffId = user.id; // staff who handled it

    try {
      await this.appointmentRepo.update(id, changes);
    } catch (e) {
      this.handleDuplicate(e);
    }

    // Keep the queue in sync with the appointment
    if (dto.status === AppointmentStatus.Cancelled) {
      await this.queueRepo.update({ appointmentId: id }, { queueStatus: QueueStatus.Skipped });
    }
    if (dto.appointmentDate && dto.appointmentDate !== appointment.appointmentDate) {
      await this.queueRepo.update(
        { appointmentId: id },
        {
          queueDate: dto.appointmentDate,
          queueNumber: await this.nextQueueNumber(dto.appointmentDate),
        },
      );
    }

    return this.findOne(id, user);
  }

  async remove(id: number, user: AuthUser) {
    const appointment = await this.findOne(id, user);
    await this.appointmentRepo.remove(appointment); // queue row is removed by ON DELETE CASCADE
    return { message: `Appointment ${id} deleted` };
  }

  private async nextQueueNumber(date: string) {
    const row = await this.queueRepo
      .createQueryBuilder('q')
      .select('MAX(q.queueNumber)', 'max')
      .where('q.queueDate = :date', { date })
      .getRawOne();
    return Number(row?.max ?? 0) + 1;
  }

  private handleDuplicate(e: any): never {
    if (e?.code === 'ER_DUP_ENTRY') {
      throw new ConflictException(
        'That doctor already has an appointment at this date and time',
      );
    }
    throw e;
  }
}