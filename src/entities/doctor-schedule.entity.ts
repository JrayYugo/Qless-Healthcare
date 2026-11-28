import {
  Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, type Relation,
} from 'typeorm';
import { Doctor } from './doctor.entity';

export enum DayOfWeek {
  Monday = 'Monday', Tuesday = 'Tuesday', Wednesday = 'Wednesday',
  Thursday = 'Thursday', Friday = 'Friday', Saturday = 'Saturday', Sunday = 'Sunday',
}

@Entity('doctorschedule')
export class DoctorSchedule {
  @PrimaryGeneratedColumn({ name: 'ScheduleID' })
  scheduleId: number;

  @Column({ name: 'DoctorID' })
  doctorId: number;

  @ManyToOne(() => Doctor, (d) => d.schedules, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'DoctorID' })
  doctor: Relation<Doctor>;

  @Column({ name: 'DayOfWeek', type: 'enum', enum: DayOfWeek })
  dayOfWeek: DayOfWeek;

  @Column({ name: 'StartTime', type: 'time' })
  startTime: string;

  @Column({ name: 'EndTime', type: 'time' })
  endTime: string;

  @Column({ name: 'MaxPatients', type: 'int' })
  maxPatients: number;
}
