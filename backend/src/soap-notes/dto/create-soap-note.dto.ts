import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateSoapNoteDto {
  @ApiProperty({
    description: 'Appointment ID associated with the SOAP note',
    example: 'appointment-uuid-here',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  appointmentId: string;

  @ApiProperty({
    description: 'Subjective information from the patient',
    example: 'Patient reports chest pain for the past 2 days',
    required: false,
  })
  @IsOptional()
  @IsString()
  subjective?: string;

  @ApiProperty({
    description: 'Objective findings from examination',
    example: 'Blood pressure 140/90, heart rate 95 bpm',
    required: false,
  })
  @IsOptional()
  @IsString()
  objective?: string;

  @ApiProperty({
    description: 'Assessment and diagnosis',
    example: 'Suspected angina, rule out MI',
    required: false,
  })
  @IsOptional()
  @IsString()
  assessment?: string;

  @ApiProperty({
    description: 'Plan and treatment',
    example: 'Order ECG, cardiac enzymes, refer to cardiologist',
    required: false,
  })
  @IsOptional()
  @IsString()
  plan?: string;

  @ApiProperty({
    description: 'Generated care plan',
    example: 'Comprehensive treatment plan based on assessment',
    required: false,
  })
  @IsOptional()
  @IsString()
  generatedPlan?: string;
}