import {
  IsDateString, IsEnum, IsOptional, IsString, MaxLength,
} from 'class-validator';
import { Gender } from '../entities/patient.entity';

export class UpdatePatientDto {
  @IsOptional() @IsString() @MaxLength(50)
  firstName?: string;

  @IsOptional() @IsString() @MaxLength(50)
  lastName?: string;

  @IsOptional() @IsDateString()
  dateOfBirth?: string;

  @IsOptional() @IsEnum(Gender)
  gender?: Gender;

  @IsOptional() @IsString() @MaxLength(15)
  contactNumber?: string;
}