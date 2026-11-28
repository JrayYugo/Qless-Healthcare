import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from '../entities/patient.entity';
import { UpdatePatientDto } from './update-patient.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient) private patientRepo: Repository<Patient>,
  ) {}

  findAll() {
    return this.patientRepo.find({ order: { patientId: 'ASC' } });
  }

  async findOne(id: number) {
    const patient = await this.patientRepo.findOne({ where: { patientId: id } });
    if (!patient) throw new NotFoundException(`Patient ${id} not found`);
    return patient;
  }

  async update(id: number, dto: UpdatePatientDto) {
    const patient = await this.findOne(id);
    Object.assign(patient, dto);
    return this.patientRepo.save(patient);
  }

  async remove(id: number) {
    const patient = await this.findOne(id);
    await this.patientRepo.remove(patient);
    return { message: `Patient ${id} deleted` };
  }
}