import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Appointment } from './appointment.entity';
import { DoctorSchedule } from './doctor-schedule.entity';

export enum DoctorStatus { Available = 'Available', Unavailable = 'Unavailable' }

@Entity('doctor')
export class Doctor {
  @PrimaryGeneratedColumn({ name: 'DoctorID' })
  doctorId: number;

  @Column({ name: 'FirstName', length: 50 })
  firstName: string;

  @Column({ name: 'LastName', length: 50 })
  lastName: string;

  @Column({ name: 'Specialization', length: 100 })
  specialization: string;

  @Column({ name: 'ContactNumber', length: 15, nullable: true })
  contactNumber: string;

  @Column({ name: 'Email', length: 100, unique: true, nullable: true })
  email: string;

  @Column({ name: 'Status', type: 'enum', enum: DoctorStatus, default: DoctorStatus.Available })
  status: DoctorStatus;

  @OneToMany(() => DoctorSchedule, (s) => s.doctor)
  schedules: DoctorSchedule[];

  @OneToMany(() => Appointment, (a) => a.doctor)
  appointments: Appointment[];
}
