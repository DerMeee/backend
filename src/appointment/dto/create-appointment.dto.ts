import { ApiProperty } from '@nestjs/swagger';
import { VisitMode } from '@prisma/client';
import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateAppointmentDto {
  // Doctor's User ID (we'll resolve to Doctor.id internally)
  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  doctorUserId: string;

  @IsNotEmpty()
  @IsDateString()
  @ApiProperty()
  // Date in YYYY-MM-DD
  date: Date;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  // Time in HH:mm (24h)
  time: string;

  @IsNotEmpty()
  @IsInt()
  @ApiProperty()
  // Optional duration in minutes
  durationMinutes?: number;

  @IsOptional()
  @IsString()
  @ApiProperty()
  // Optional appointment type/label
  type?: string;

  // In-person visits are no longer offered; ONSITE stays in the enum for past appointments.
  @IsOptional()
  @IsIn([VisitMode.ONLINE], {
    message: 'Only online appointments are available',
  })
  @ApiProperty({
    enum: [VisitMode.ONLINE],
    description: 'Always ONLINE (the default when omitted)',
    example: VisitMode.ONLINE,
    required: false,
  })
  visitMode?: VisitMode;
}
