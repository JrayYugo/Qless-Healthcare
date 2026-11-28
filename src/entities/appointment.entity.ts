import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany,
  OneToOne, PrimaryGeneratedColumn, type Relation, Unique, UpdateDateColumn,
} from 'typeorm';
import { Patient } from './patient.entity';
import { Doctor } from './doctor.entity';
import { Staff } from './staff.entity';
import { Queue } from './queue.entity';
import { Notification } from './notification.entity';

export enum AppointmentStatus {
  Pending = 'Pending', Confirmed = 'Confirmed', Completed = 'Completed',
  Cancelled = 'Cancelled', NoShow = 'No-Show',
}

@Entity('appointment')
@Unique(['doctorId', 'appointmentDate', 'appointmentTime'])
export class Appointment {
  @PrimaryGeneratedColumn({ name: 'AppointmentID' })
  appointmentId: number;

  @Column({ name: 'PatientID' })
  patientId: number;

  @ManyToOne(() => Patient, (p) => p.appointments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'PatientID' })
  patient: Relation<Patient>;

  @Column({ name: 'DoctorID' })
  doctorId: number;

  @ManyToOne(() => Doctor, (d) => d.appointments)
  @JoinColumn({ name: 'DoctorID' })
  doctor: Relation<Doctor>;

  @Column({ name: 'StaffID', nullable: true })
  staffId: number;

  @ManyToOne(() => Staff, (s) => s.appointments, { nullable: true })
  @JoinColumn({ name: 'StaffID' })
  staff: Relation<Staff>;

  @Column({ name: 'AppointmentDate', type: 'date' })
  appointmentDate: string;

  @Column({ name: 'AppointmentTime', type: 'time' })
  appointmentTime: string;

  @Column({ name: 'ReasonForVisit', length: 255 })
  reasonForVisit: string;

  @Column({ name: 'Status', type: 'enum', enum: AppointmentStatus, default: AppointmentStatus.Pending })
  status: AppointmentStatus;

  @CreateDateColumn({ name: 'DateBooked' })
  dateBooked: Date;

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UpdatedAt' })
  updatedAt: Date;

  @Column({ name: 'IsDeleted', type: 'boolean', default: false })
  isDeleted: boolean;

  @Column({ name: 'CreatedBy', type: 'int', nullable: true })
  createdBy: number | null;

  @OneToOne(() => Queue, (q) => q.appointment)
  queue: Relation<Queue>;

  @OneToMany(() => Notification, (n) => n.appointment)
  notifications: Notification[];
}
