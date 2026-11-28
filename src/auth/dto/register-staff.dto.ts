import {
  IsEmail, IsEnum, IsOptional, IsString, MaxLength, MinLength,
} from 'class-validator';
import { StaffRole } from '../../entities/staff.entity';

export class RegisterStaffDto {
  @IsString() @MaxLength(50)
  firstName: string;

  @IsString() @MaxLength(50)
  lastName: string;

  @IsEmail()
  email: string;

  @IsString() @MinLength(8)
  password: string;

  @IsEnum(StaffRole)
  role: StaffRole;

  @IsOptional() @IsString() @MaxLength(15)
  contactNumber?: string;
}