import { IsEnum, IsOptional, IsString, Matches, MaxLength } from 'class-validator';
import { AppointmentStatus } from '../entities/appointment.entity';
import { DATE_REGEX, TIME_REGEX } from './create-appointment.dto';

export class UpdateAppointmentDto {
  @IsOptional() @Matches(DATE_REGEX, { message: 'appointmentDate must be YYYY-MM-DD' })
  appointmentDate?: string;

  @IsOptional() @Matches(TIME_REGEX, { message: 'appointmentTime must be HH:MM or HH:MM:SS' })
  appointmentTime?: string;

  @IsOptional() @IsString() @MaxLength(255)
  reasonForVisit?: string;

  @IsOptional() @IsEnum(AppointmentStatus)
  status?: AppointmentStatus;
}