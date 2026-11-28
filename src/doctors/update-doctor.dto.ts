import { IsEmail, IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { DoctorStatus } from '../entities/doctor.entity';

export class UpdateDoctorDto {
  @IsOptional() @IsString() @MaxLength(50)
  firstName?: string;

  @IsOptional() @IsString() @MaxLength(50)
  lastName?: string;

  @IsOptional() @IsString() @MaxLength(100)
  specialization?: string;

  @IsOptional() @IsString() @MaxLength(15)
  contactNumber?: string;

  @IsOptional() @IsEmail()
  email?: string;

  @IsOptional() @IsEnum(DoctorStatus)
  status?: DoctorStatus;
}
