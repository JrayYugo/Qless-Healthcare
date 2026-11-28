import {
  IsEmail, IsEnum, IsDateString, IsString, MaxLength, MinLength,
} from 'class-validator';
import { Gender } from '../../entities/patient.entity';

export class RegisterDto {
  @IsString() @MaxLength(50)
  firstName: string;

  @IsString() @MaxLength(50)
  lastName: string;

  @IsDateString()
  dateOfBirth: string;

  @IsEnum(Gender)
  gender: Gender;

  @IsString() @MaxLength(15)
  contactNumber: string;

  @IsEmail()
  email: string;

  @IsString() @MinLength(8)
  password: string;
}