import {
  Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { Appointment } from './appointment.entity';
import { Notification } from './notification.entity';

export enum Gender { Male = 'Male', Female = 'Female', Other = 'Other' }

@Entity('patient')
export class Patient {
  @PrimaryGeneratedColumn({ name: 'PatientID' })
  patientId: number;

  @Column({ name: 'FirstName', length: 50 })
  firstName: string;

  @Column({ name: 'LastName', length: 50 })
  lastName: string;

  @Column({ name: 'DateOfBirth', type: 'date' })
  dateOfBirth: string;

  @Column({ name: 'Gender', type: 'enum', enum: Gender })
  gender: Gender;

  @Column({ name: 'ContactNumber', length: 15 })
  contactNumber: string;

  @Column({ name: 'Email', length: 100, unique: true })
  email: string;

  @Column({ name: 'PasswordHash', length: 255, select: false })
  passwordHash: string;

  @CreateDateColumn({ name: 'DateRegistered' })
  dateRegistered: Date;

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UpdatedAt' })
  updatedAt: Date;

  @Column({ name: 'IsDeleted', type: 'boolean', default: false })
  isDeleted: boolean;

  @Column({ name: 'CreatedBy', type: 'int', nullable: true })
  createdBy: number | null;

  @OneToMany(() => Appointment, (a) => a.patient)
  appointments: Appointment[];

  @OneToMany(() => Notification, (n) => n.patient)
  notifications: Notification[];
}
