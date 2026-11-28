import {
  BadRequestException, ConflictException, Injectable, NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from '../entities/doctor.entity';
import { DoctorSchedule } from '../entities/doctor-schedule.entity';
import { CreateDoctorDto } from './create-doctor.dto';
import { CreateScheduleDto } from './create-schedule.dto';
import { UpdateDoctorDto } from './update-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor) private doctorRepo: Repository<Doctor>,
    @InjectRepository(DoctorSchedule)
    private scheduleRepo: Repository<DoctorSchedule>,
  ) {}

  async create(dto: CreateDoctorDto) {
    if (dto.email) {
      const exists = await this.doctorRepo.findOne({ where: { email: dto.email } });
      if (exists) throw new ConflictException('Doctor email already exists');
    }
    return this.doctorRepo.save(this.doctorRepo.create(dto));
  }

  findAll() {
    return this.doctorRepo.find({ order: { doctorId: 'ASC' } });
  }

  async findOne(id: number) {
    const doctor = await this.doctorRepo.findOne({ where: { doctorId: id } });
    if (!doctor) throw new NotFoundException(`Doctor ${id} not found`);
    return doctor;
  }

  async update(id: number, dto: UpdateDoctorDto) {
    const doctor = await this.findOne(id);
    Object.assign(doctor, dto);
    return this.doctorRepo.save(doctor);
  }

  async remove(id: number) {
    const doctor = await this.findOne(id);
    try {
      await this.doctorRepo.remove(doctor);
    } catch (e: any) {
      if (e?.code === 'ER_ROW_IS_REFERENCED_2') {
        throw new ConflictException(
          'Doctor has appointments and cannot be deleted. Set status to Unavailable instead.',
        );
      }
      throw e;
    }
    return { message: `Doctor ${id} deleted` };
  }

  async addSchedule(doctorId: number, dto: CreateScheduleDto) {
    await this.findOne(doctorId);
    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException('endTime must be after startTime');
    }
    return this.scheduleRepo.save(this.scheduleRepo.create({ ...dto, doctorId }));
  }

  async getSchedules(doctorId: number) {
    await this.findOne(doctorId);
    return this.scheduleRepo.find({
      where: { doctorId },
      order: { scheduleId: 'ASC' },
    });
  }
}