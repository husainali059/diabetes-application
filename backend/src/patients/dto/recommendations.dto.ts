import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsEnum } from 'class-validator';

export enum GuidelineType {
  NICE = 'NICE',
  AACE = 'AACE',
  ADA = 'ADA',
  OpenAI = 'OpenAI'
}

export class RecommendationsDto {
  @ApiProperty({ 
    enum: GuidelineType, 
    example: 'NICE', 
    description: 'Clinical guideline to follow for recommendations',
    required: true 
  })
  @IsEnum(GuidelineType)
  guidelines: GuidelineType;

  @ApiProperty({ 
    example: 'Type 2', 
    description: 'Type of diabetes',
    required: false 
  })
  @IsOptional()
  @IsString()
  diabetes_type?: string;

  @ApiProperty({ 
    example: 'Metformin 500mg twice daily', 
    description: 'Current medications the patient is taking',
    required: false 
  })
  @IsOptional()
  @IsString()
  currentMedications?: string;

  @ApiProperty({ 
    example: 'Father has Type 2 diabetes', 
    description: 'Family history of diabetes or related conditions',
    required: false 
  })
  @IsOptional()
  @IsString()
  familyHistory?: string;

  @ApiProperty({ 
    example: 'Penicillin', 
    description: 'Known allergies',
    required: false 
  })
  @IsOptional()
  @IsString()
  allergies?: string;

  @ApiProperty({ 
    example: 7.5, 
    description: 'HbA1c percentage value',
    required: false 
  })
  @IsOptional()
  @IsNumber()
  hba1cPercent?: number | null;

  @ApiProperty({ 
    example: 140, 
    description: 'Fasting blood glucose in mg/dL',
    required: false 
  })
  @IsOptional()
  @IsNumber()
  bloodGlucoseFastingMgDl?: number | null;

  @ApiProperty({ 
    example: 70, 
    description: 'Patient weight in kilograms',
    required: false 
  })
  @IsOptional()
  @IsNumber()
  weightKg?: number | null;

  @ApiProperty({ 
    example: 170, 
    description: 'Patient height in centimeters',
    required: false 
  })
  @IsOptional()
  @IsNumber()
  heightCm?: number | null;

  @ApiProperty({ 
    example: '140/90', 
    description: 'Blood pressure reading (systolic/diastolic)',
    required: false 
  })
  @IsOptional()
  @IsString()
  bloodPressure?: string | null;

  @ApiProperty({ 
    example: 'No foot ulcers detected, good circulation', 
    description: 'Foot examination findings',
    required: false 
  })
  @IsOptional()
  @IsString()
  footExamNotes?: string | null;

  @ApiProperty({ 
    example: '6 months', 
    description: 'Duration of diabetes diagnosis',
    required: false 
  })
  @IsOptional()
  @IsString()
  duration?: string;

  @ApiProperty({ 
    example: 45, 
    description: 'Patient age in years',
    required: false 
  })
  @IsOptional()
  @IsNumber()
  age?: number | null;

  @ApiProperty({ 
    example: 'male', 
    description: 'Patient gender',
    required: false 
  })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiProperty({ 
    example: 'Increased thirst, frequent urination', 
    description: 'Current symptoms reported by patient',
    required: false 
  })
  @IsOptional()
  @IsString()
  currentSymptoms?: string;

  @ApiProperty({ 
    example: 'Mild peripheral neuropathy', 
    description: 'Neuropathy status',
    required: false 
  })
  @IsOptional()
  @IsString()
  neuropathy?: string;

  @ApiProperty({ 
    example: 'No nephropathy detected', 
    description: 'Nephropathy status',
    required: false 
  })
  @IsOptional()
  @IsString()
  nephropathy?: string;

  @ApiProperty({ 
    example: 72, 
    description: 'Patient pulse rate in bpm',
    required: false 
  })
  @IsOptional()
  @IsNumber()
  pulse?: number | null;

  @ApiProperty({ 
    example: 'No retinopathy detected', 
    description: 'Eye examination findings',
    required: false 
  })
  @IsOptional()
  @IsString()
  eyeExamNotes?: string;
}

export class RecommendationsResponseDto {
  @ApiProperty({ 
    example: [
      {
        medicine_name: "Metformin",
        quantity_dose_strength: "500mg twice daily",
        reason: "First-line treatment for Type 2 diabetes",
        reference: "NICE Guidelines"
      }
    ],
    description: 'Recommended medications with dosage and reasoning'
  })
  medicines: Array<{
    medicine_name: string;
    quantity_dose_strength: string;
    reason: string | string[];
    reference: string;
  }>;

  @ApiProperty({ 
    example: ["Follow a balanced diet", "Exercise regularly", "Monitor blood glucose"],
    description: 'Lifestyle recommendations'
  })
  lifestyle: string[];

  @ApiProperty({ 
    example: ["Start with low dose", "Monitor for side effects", "Check kidney function"],
    description: 'Clinical notes and considerations'
  })
  notes: string[];

  @ApiProperty({ 
    example: ["HbA1c every 3 months", "Kidney function tests", "Eye examination"],
    description: 'Recommended investigations and monitoring'
  })
  investigations: string[];
}
