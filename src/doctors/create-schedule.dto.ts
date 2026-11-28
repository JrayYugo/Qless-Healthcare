import { IsEnum, IsInt, IsString, Matches, Min } from 'class-validator';
import { DayOfWeek } from '../entities/doctor-schedule.entity';

const TIME = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

export class CreateScheduleDto {
  @IsEnum(DayOfWeek)
  dayOfWeek: DayOfWeek;

  @IsString() @Matches(TIME, { message: 'startTime must be HH:MM or HH:MM:SS' })
  startTime: string;

  @IsString() @Matches(TIME, { message: 'endTime must be HH:MM or HH:MM:SS' })
  endTime: string;

  @IsInt() @Min(1)
  maxPatients: number;
}