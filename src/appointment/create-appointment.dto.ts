import { IsInt, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

export class CreateAppointmentDto {
  // Only used when staff book for a patient. Patients book for themselves.
  @IsOptional() @IsInt()
  patientId?: number;

  @IsInt()
  doctorId: number;

  @Matches(DATE_REGEX, { message: 'appointmentDate must be YYYY-MM-DD' })
  appointmentDate: string;

  @Matches(TIME_REGEX, { message: 'appointmentTime must be HH:MM or HH:MM:SS' })
  appointmentTime: string;

  @IsString() @MaxLength(255)
  reasonForVisit: string;
}