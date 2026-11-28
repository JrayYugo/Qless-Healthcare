import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, UpdateDateColumn,
  PrimaryGeneratedColumn, type Relation,
} from 'typeorm';
import { Patient } from './patient.entity';
import { Appointment } from './appointment.entity';

export enum NotificationType {
  Confirmation = 'Confirmation', Reminder = 'Reminder',
  QueueUpdate = 'QueueUpdate', Cancellation = 'Cancellation',
}

@Entity('notification')
export class Notification {
  @PrimaryGeneratedColumn({ name: 'NotificationID' })
  notificationId: number;

  @Column({ name: 'PatientID' })
  patientId: number;

  @ManyToOne(() => Patient, (p) => p.notifications, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'PatientID' })
  patient: Relation<Patient>;

  @Column({ name: 'AppointmentID' })
  appointmentId: number;

  @ManyToOne(() => Appointment, (a) => a.notifications, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'AppointmentID' })
  appointment: Relation<Appointment>;

  @Column({ name: 'NotificationType', type: 'enum', enum: NotificationType })
  notificationType: NotificationType;

  @Column({ name: 'Message', length: 255 })
  message: string;

  @CreateDateColumn({ name: 'DateSent' })
  dateSent: Date;

  @Column({ name: 'IsRead', default: false })
  isRead: boolean;

  @UpdateDateColumn({ name: 'DateUpdated' })
  dateUpdated: Date;

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UpdatedAt' })
  updatedAt: Date;

  @Column({ name: 'IsDeleted', type: 'boolean', default: false })
  isDeleted: boolean;

  @Column({ name: 'CreatedBy', type: 'int', nullable: true })
  createdBy: number | null;
}
