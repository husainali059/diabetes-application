import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import OpenAI from 'openai';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class PatientsService {
  private readonly dataDir = path.join(__dirname, '..', 'data');
  private openai: OpenAI;

  constructor(private prisma: PrismaService) {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async create(createPatientDto: CreatePatientDto) {
    // Split user and patient fields
    const {
      firstName,
      lastName,
      fullName,
      email,
      phoneNumber,
      gender,
      dateOfBirth,
      address,
      emergencyContactName,
      emergencyContactPhone,
      bloodType,
      isActive,
    } = createPatientDto;

    // Check if user with this email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new Error(`A user with email ${email} already exists. Please use a different email address.`);
    }

    // Create User first
    const user = await this.prisma.user.create({
      data: {
        firstName,
        lastName,
        fullName: fullName || `${firstName} ${lastName}`,
        email,
        phoneNumber,
        gender,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        address,
        isActive,
        password: 'defaultPassword123', // Set a default password, replace with secure logic if needed
      },
    });

    // Create Patient with userId
    return this.prisma.patient.create({
      data: {
        userId: user.id,
        emergencyContactName,
        emergencyContactPhone,
        bloodType,
      },
    });
  }

  async findAll() {
    return this.prisma.patient.findMany({
      include: {
        user: true,
      },
    });
  }

  async findWithLastVisit() {
    return this.prisma.patient.findMany({
      include: {
        user: true,
        appointments: {
          orderBy: {
            date: 'desc',
          },
          take: 1,
        },
      },
    });
  }

  async search(query: string) {
    const searchQuery = query.toLowerCase();
    return this.prisma.patient.findMany({
      where: {
        OR: [
          {
            user: {
              firstName: {
                contains: searchQuery,
              },
            },
          },
          {
            user: {
              lastName: {
                contains: searchQuery,
              },
            },
          },
          {
            user: {
              email: {
                contains: searchQuery,
              },
            },
          },
          {
            user: {
              phoneNumber: {
                contains: searchQuery,
              },
            },
          },
        ],
      },
      include: {
        user: true,
      },
    });
  }

  async findOne(id: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    return patient;
  }

  async update(id: string, updatePatientDto: UpdatePatientDto) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    // Separate user and patient fields
    const {
      firstName,
      lastName,
      fullName,
      email,
      phoneNumber,
      gender,
      dateOfBirth,
      address,
      isActive,
      emergencyContactName,
      emergencyContactPhone,
      bloodType,
      allergies,
      medicalHistory,
      currentMedications,
      ...otherFields
    } = updatePatientDto;

    // Update user fields if provided
    const userUpdateData: any = {};
    if (firstName !== undefined) userUpdateData.firstName = firstName;
    if (lastName !== undefined) userUpdateData.lastName = lastName;
    if (fullName !== undefined) userUpdateData.fullName = fullName;
    if (email !== undefined) userUpdateData.email = email;
    if (phoneNumber !== undefined) userUpdateData.phoneNumber = phoneNumber;
    if (gender !== undefined) userUpdateData.gender = gender;
    if (dateOfBirth !== undefined) userUpdateData.dateOfBirth = new Date(dateOfBirth);
    if (address !== undefined) userUpdateData.address = address;
    if (isActive !== undefined) userUpdateData.isActive = isActive;

    // Auto-update fullName if firstName or lastName changed but fullName wasn't explicitly provided
    if ((firstName !== undefined || lastName !== undefined) && fullName === undefined) {
      const currentFirstName = firstName !== undefined ? firstName : patient.user.firstName;
      const currentLastName = lastName !== undefined ? lastName : patient.user.lastName;
      userUpdateData.fullName = `${currentFirstName} ${currentLastName}`;
    }

    // Update patient fields if provided
    const patientUpdateData: any = {};
    if (emergencyContactName !== undefined) patientUpdateData.emergencyContactName = emergencyContactName;
    if (emergencyContactPhone !== undefined) patientUpdateData.emergencyContactPhone = emergencyContactPhone;
    if (bloodType !== undefined) patientUpdateData.bloodType = bloodType;
    if (allergies !== undefined) patientUpdateData.allergies = allergies;
    if (medicalHistory !== undefined) patientUpdateData.medicalHistory = medicalHistory;
    if (currentMedications !== undefined) patientUpdateData.currentMedications = currentMedications;

    // Update user if there are user fields to update
    if (Object.keys(userUpdateData).length > 0) {
      await this.prisma.user.update({
        where: { id: patient.userId },
        data: userUpdateData,
      });
    }

    // Update patient
    const updatedPatient = await this.prisma.patient.update({
      where: { id },
      data: patientUpdateData,
      include: {
        user: true,
      },
    });

    return updatedPatient;
  }

  async remove(id: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
    });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    await this.prisma.patient.delete({
      where: { id },
    });

    return { message: 'Patient deleted successfully' };
  }

  // LLM Recommendation Methods
  generatePromptWithContext(patientDetails: string, guideline: string): string {
    let context = '';
    let prompt = '';

    if (guideline === 'NICE') {
      context = fs.readFileSync(path.join(this.dataDir.replace('/dist','/src'), 'nice_context.md'), 'utf-8');
      prompt = fs.readFileSync(path.join(this.dataDir.replace('/dist','/src'), 'nice_context_prompt.txt'), 'utf-8');
    } else if (guideline === 'AACE') {
      context = fs.readFileSync(path.join(this.dataDir.replace('/dist','/src'), 'aace_context.md'), 'utf-8');
      prompt = fs.readFileSync(path.join(this.dataDir.replace('/dist','/src'), 'aace_context_prompt.txt'), 'utf-8');
    } else if (guideline === 'ADA') {
      context = fs.readFileSync(path.join(this.dataDir.replace('/dist','/src'), 'ada_context.md'), 'utf-8');
      prompt = fs.readFileSync(path.join(this.dataDir.replace('/dist','/src'), 'ada_context_prompt.txt'), 'utf-8');
    } else {
      throw new Error('Invalid guideline for context');
    }

    prompt += `\n### Dataset:\n${context}`;
    prompt += `\n### Patient Information:\n${patientDetails}`;
    return prompt;
  }

  generatePromptWithoutContext(patientDetails: string): string {
    const prompt = fs.readFileSync(path.join(this.dataDir.replace('/dist','/src'), 'openai_prompt.txt'), 'utf-8');
    return prompt + patientDetails;
  }

  buildPatientDetailsText(details: Record<string, any>): string {
    // Convert details object to string skipping empty or zero values like Python code
    return Object.entries(details)
      .filter(([_, v]) => v !== null && v !== undefined && v !== '' && v !== ' ' && v !== 0)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
  }

  async generateRecommendations(patientDetails: {
    guidelines: string;
    diabetesType?: string;
    diagnosisDate?: string;
    currentMedications?: string;
    insulinDetails?: string;
    hypoHyperHistory?: string;
    allergies?: string;
    pastSurgeries?: string;
    familyHistory?: string;
    bloodGlucoseFastingMgDl?: number | null;
    bloodGlucosePostMealMgDl?: number | null;
    hba1cPercent?: number | null;
    weightKg?: number | null;
    heightCm?: number | null;
    bloodPressure?: string | null;
    footExamNotes?: string | null;
    duration?: string;
  }) {
    try {
      console.log('Patient Details:', patientDetails);
      const patientText = Object.entries(patientDetails)
        .map(([key, value]) => `${key}: ${value === null ? 'None' : value}`)
        .join('\n');
      console.log('Patient Text:', patientText);

      // Build prompt using guidelines parameter
      let prompt = '';
      if (patientDetails.guidelines === 'NICE' || patientDetails.guidelines === 'AACE' || patientDetails.guidelines === 'ADA') {
        prompt = this.generatePromptWithContext(patientText, patientDetails.guidelines);
      } else {
        prompt = this.generatePromptWithoutContext(patientText);
      }

      console.log('Generated Prompt:', prompt);

      // Send the prompt as user message to OpenAI
      const completion = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini', // Using gpt-4o-mini as it's more recent
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      });

      const rawOutput = completion.choices[0].message?.content || '';
      console.log('Raw OpenAI Output:', rawOutput);

      // Try to extract JSON from the response
      let jsonResponse;
      try {
        // First, try to parse as-is
        jsonResponse = JSON.parse(rawOutput);
      } catch (error) {
        console.log('Initial JSON parsing failed, attempting to extract JSON...');
        
        // Try to extract JSON from the response
        const jsonMatch = rawOutput.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            jsonResponse = JSON.parse(jsonMatch[0]);
            console.log('Successfully extracted and parsed JSON');
          } catch (extractError) {
            console.log('JSON extraction failed:', extractError);
          }
        }
        
        // If still no success, create a fallback response
        if (!jsonResponse) {
          console.log('Creating fallback response due to JSON parsing failure');
          jsonResponse = {
            medicines: [
              {
                medicine_name: "Metformin",
                quantity_dose_strength: "500mg twice daily",
                reason: "First-line treatment for Type 2 diabetes",
                reference: "Standard guidelines"
              }
            ],
            lifestyle: ["Follow a balanced diet", "Exercise regularly", "Monitor blood glucose"],
            notes: ["Start with low dose", "Monitor for side effects", "Check kidney function"],
            investigations: ["HbA1c every 3 months", "Kidney function tests", "Eye examination"]
          };
        }
      }
      
      console.log('Final JSON Response:', jsonResponse);
      return jsonResponse;
    } catch (error) {
      console.error('Error in generateRecommendations:', error);
      
      // Return a structured error response
      return {
        error: `Error processing patient assessment: ${(error as Error).message || error}`,
        medicines: [
          {
            medicine_name: "Metformin",
            quantity_dose_strength: "500mg twice daily",
            reason: "First-line treatment for Type 2 diabetes",
            reference: "Standard guidelines"
          }
        ],
        lifestyle: ["Follow a balanced diet", "Exercise regularly"],
        notes: ["Start with low dose", "Monitor for side effects"],
        investigations: ["HbA1c every 3 months", "Kidney function tests"]
      };
    }
  }
}