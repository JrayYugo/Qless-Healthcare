import {
  ConflictException, Injectable, OnModuleInit, UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Patient } from '../entities/patient.entity';
import { Staff, StaffRole, StaffStatus } from '../entities/staff.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RegisterStaffDto } from './dto/register-staff.dto';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectRepository(Patient) private patientRepo: Repository<Patient>,
    @InjectRepository(Staff) private staffRepo: Repository<Staff>,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  // Creates the first Admin from .env if none exists yet
  async onModuleInit() {
    const admins = await this.staffRepo.count({ where: { role: StaffRole.Admin } });
    const email = this.config.get<string>('ADMIN_EMAIL');
    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (admins === 0 && email && password) {
      await this.staffRepo.save(
        this.staffRepo.create({
          firstName: 'System',
          lastName: 'Admin',
          email,
          passwordHash: await bcrypt.hash(password, 10),
          role: StaffRole.Admin,
        }),
      );
      console.log(`Default admin created: ${email}`);
    }
  }

  async register(dto: RegisterDto) {
    const exists = await this.patientRepo.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already registered');

    const { password, ...rest } = dto;
    const saved = await this.patientRepo.save(
      this.patientRepo.create({
        ...rest,
        passwordHash: await bcrypt.hash(password, 10),
      }),
    );
    const { passwordHash, ...safe } = saved;
    return safe;
  }

  async registerStaff(dto: RegisterStaffDto) {
    const exists = await this.staffRepo.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already registered');

    const { password, ...rest } = dto;
    const saved = await this.staffRepo.save(
      this.staffRepo.create({
        ...rest,
        passwordHash: await bcrypt.hash(password, 10),
      }),
    );
    const { passwordHash, ...safe } = saved;
    return safe;
  }

  async login(dto: LoginDto) {
    // passwordHash has select:false, so we add it explicitly here
    const patient = await this.patientRepo
      .createQueryBuilder('p')
      .addSelect('p.passwordHash')
      .where('p.email = :email', { email: dto.email })
      .getOne();

    if (patient && (await bcrypt.compare(dto.password, patient.passwordHash))) {
      return this.sign(patient.patientId, patient.email, 'Patient');
    }

    const staff = await this.staffRepo
      .createQueryBuilder('s')
      .addSelect('s.passwordHash')
      .where('s.email = :email', { email: dto.email })
      .getOne();

    if (
      staff &&
      staff.status === StaffStatus.Active &&
      (await bcrypt.compare(dto.password, staff.passwordHash))
    ) {
      return this.sign(staff.staffId, staff.email, staff.role);
    }

    throw new UnauthorizedException('Invalid email or password');
  }

  async getProfile(user: { id: number; role: string }) {
    if (user.role === 'Patient') {
      return this.patientRepo.findOne({ where: { patientId: user.id } });
    }
    return this.staffRepo.findOne({ where: { staffId: user.id } });
  }

  private sign(id: number, email: string, role: string) {
    const accessToken = this.jwtService.sign({ sub: id, email, role });
    return { accessToken, user: { id, email, role } };
  }
}