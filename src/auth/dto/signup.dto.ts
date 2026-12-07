import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  IsNumber,
  IsInt,
  Matches,
} from 'class-validator';
import { Transform } from 'class-transformer';

export enum SignupRole {
  PATIENT = 'PATIENT',
  DOCTOR = 'DOCTOR',
}

export class SignupDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  @ApiProperty({ example: 'John Doe' })
  name: string;

  @IsEmail({}, { message: 'invalid email format' })
  @MaxLength(50, { message: 'email can not be longer than 50 charaters' })
  @MinLength(6, { message: 'email must be at least 6 characters long' })
  @ApiProperty({ example: 'john@example.com' })
  email: string;

  // Stored without spaces, dots or dashes: "0555 12 34 56" -> "0555123456".
  @Transform(({ value }) =>
    typeof value === 'string' ? value.replace(/[\s.-]/g, '') : value,
  )
  @IsNotEmpty({ message: 'phone number is required' })
  @IsString()
  @Matches(/^\+?\d{9,15}$/, { message: 'invalid phone number' })
  @ApiProperty({ example: '0555123456' })
  phoneNumber: string;

  @IsNotEmpty()
  @MinLength(6, { message: 'password must be at least 6 characters long' })
  @MaxLength(50, { message: 'password can not be longer than 50 charaters' })
  @ApiProperty({ example: 'P@ssw0rd!' })
  password: string;

  @IsOptional()
  @IsEnum(SignupRole)
  @ApiPropertyOptional({ enum: SignupRole, default: SignupRole.PATIENT })
  role?: SignupRole;

  // Optional address
  @IsOptional()
  @IsString()
  @ApiPropertyOptional()
  street?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional()
  city?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional()
  state?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional()
  postalCode?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional()
  country?: string;

  // Doctor-only fields
  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({ example: 1500 })
  fees?: number;

  @IsOptional()
  @IsInt()
  @ApiPropertyOptional({ example: 5 })
  workYears?: number;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: 'Dermatologist with focus on aesthetics' })
  about?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  @ApiPropertyOptional({ example: 'Dermatology', description: 'Doctor only' })
  specialty?: string;

  // Optional split name. When omitted, `name` is split on the first space.
  @IsOptional()
  @IsString()
  @MaxLength(60)
  @ApiPropertyOptional({ example: 'John' })
  firstName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  @ApiPropertyOptional({ example: 'Doe' })
  lastName?: string;
}

export class SignupResponseDto {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  refreshToken: string;
}
