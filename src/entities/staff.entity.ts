import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Appointment } from './appointment.entity';

export enum StaffRole { Admin = 'Admin', Receptionist = 'Receptionist' }
export enum StaffStatus { Active = 'Active', Inactive = 'Inactive' }

@Entity('staff')
export class Staff {
  @PrimaryGeneratedColumn({ name: 'StaffID' })
  staffId: number;

  @Column({ name: 'FirstName', length: 50 })
  firstName: string;

  @Column({ name: 'LastName', length: 50 })
  lastName: string;

  @Column({ name: 'Email', length: 100, unique: true })
  email: string;

  @Column({ name: 'PasswordHash', length: 255, select: false })
  passwordHash: string;

  @Column({ name: 'Role', type: 'enum', enum: StaffRole })
  role: StaffRole;

  @Column({ name: 'ContactNumber', length: 15, nullable: true })
  contactNumber: string;

  @Column({ name: 'Status', type: 'enum', enum: StaffStatus, default: StaffStatus.Active })
  status: StaffStatus;

  @OneToMany(() => Appointment, (a) => a.staff)
  appointments: Appointment[];

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UpdatedAt' })
  updatedAt: Date;

  @Column({ name: 'IsDeleted', type: 'boolean', default: false })
  isDeleted: boolean;

  @Column({ name: 'CreatedBy', type: 'int', nullable: true })
  createdBy: number | null;
}
