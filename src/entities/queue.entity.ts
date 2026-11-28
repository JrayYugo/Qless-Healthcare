import {
  Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn,
  UpdateDateColumn, type Relation,
} from 'typeorm';
import { Appointment } from './appointment.entity';

export enum QueueStatus {
  Waiting = 'Waiting', Called = 'Called', InConsultation = 'In Consultation',
  Completed = 'Completed', Skipped = 'Skipped',
}

@Entity('queue')
export class Queue {
  @PrimaryGeneratedColumn({ name: 'QueueID' })
  queueId: number;

  @Column({ name: 'AppointmentID', unique: true })
  appointmentId: number;

  @OneToOne(() => Appointment, (a) => a.queue, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'AppointmentID' })
  appointment: Relation<Appointment>;

  @Column({ name: 'QueueNumber', type: 'int' })
  queueNumber: number;

  @Column({ name: 'QueueDate', type: 'date' })
  queueDate: string;

  @Column({ name: 'QueueStatus', type: 'enum', enum: QueueStatus, default: QueueStatus.Waiting })
  queueStatus: QueueStatus;

  @Column({ name: 'TimeCheckedIn', type: 'datetime', nullable: true })
  timeCheckedIn: Date;

  @Column({ name: 'TimeCalled', type: 'datetime', nullable: true })
  timeCalled: Date;

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UpdatedAt' })
  updatedAt: Date;

  @Column({ name: 'IsDeleted', type: 'boolean', default: false })
  isDeleted: boolean;

  @Column({ name: 'CreatedBy', type: 'int', nullable: true })
  createdBy: number | null;
}
