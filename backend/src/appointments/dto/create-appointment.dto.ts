import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsDateString, IsEnum } from 'class-validator';

export enum AppointmentStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export class CreateAppointmentDto {
  @ApiProperty({
    description: 'Patient ID for the appointment',
    example: 'patient-uuid-here',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  patientId: string;

  @ApiProperty({
    description: 'Doctor ID for the appointment',
    example: 'doctor-uuid-here',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  doctorId: string;

  @ApiProperty({
    description: 'Appointment date and time',
    example: '2024-01-15T10:00:00Z',
    required: true,
  })
  @IsNotEmpty()
  @IsDateString()
  date: string;

  @ApiProperty({
    description: 'Appointment time',
    example: '10:00',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  time: string;

  @ApiProperty({
    description: 'Appointment duration in minutes',
    example: 30,
    required: false,
    default: 30,
  })
  @IsOptional()
  duration?: number;

  @ApiProperty({
    description: 'Appointment type',
    example: 'consultation',
    required: false,
    default: 'consultation',
  })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiProperty({
    description: 'Appointment status',
    example: 'SCHEDULED',
    required: false,
    enum: AppointmentStatus,
    default: 'SCHEDULED',
  })
  @IsOptional()
  @IsEnum(AppointmentStatus)
  status?: AppointmentStatus;

  @ApiProperty({
    description: 'Appointment notes',
    example: 'Regular checkup appointment',
    required: false,
  })
  @IsOptional()
  @IsString()
  notes?: string;
}