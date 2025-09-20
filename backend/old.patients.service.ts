import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import OpenAI from 'openai';

import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class PatientsService {
  private readonly dataDir = path.join(__dirname.replace('/dist',''), 'data');
  private openai: OpenAI;

  constructor(private readonly prisma: PrismaService) {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  listPatients() {
    return this.prisma.patient.findMany({ orderBy: { id: "asc" } });
  }

  getPatient(id: number) {
    // return this.prisma.patient.findUnique({ where: { id } });
  }

  listAssessments(patientId: number) {
    return this.prisma.assessment.findMany({
      where: { patientId },
      orderBy: { createdAt: "desc" },
    });
  }

  async createAssessment(
    patientId: number,
    body: {
      guidelines?: string;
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
    }
  ) {
    const assessment = await this.prisma.assessment.create({
      data: {
        patientId,
        guidelines: body.guidelines ?? null,
        diabetesType: body.diabetesType ?? null,
        diagnosisDate: body.diagnosisDate ? new Date(body.diagnosisDate) : null,
        currentMedications: body.currentMedications ?? null,
        insulinDetails: body.insulinDetails ?? null,
        hypoHyperHistory: body.hypoHyperHistory ?? null,
        allergies: body.allergies ?? null,
        pastSurgeries: body.pastSurgeries ?? null,
        familyHistory: body.familyHistory ?? null,
        bloodGlucoseFastingMgDl: body.bloodGlucoseFastingMgDl ?? null,
        bloodGlucosePostMealMgDl: body.bloodGlucosePostMealMgDl ?? null,
        hba1cPercent: body.hba1cPercent ?? null,
        weightKg: body.weightKg ?? null,
        heightCm: body.heightCm ?? null,
        bloodPressure: body.bloodPressure ?? null,
        footExamNotes: body.footExamNotes ?? null,
      },
    });

    return assessment;
  }
  generatePromptWithContext(patientDetails: string, guideline: string): string {

    let context = '';
    let prompt = '';


    if (guideline === 'NICE') {
      context = fs.readFileSync(path.join(this.dataDir, 'nice_context.txt'), 'utf-8');
      prompt = fs.readFileSync(path.join(this.dataDir, 'nice_context_prompt.txt'), 'utf-8');
    } else if (guideline === 'AACE') {
      context = fs.readFileSync(path.join(this.dataDir, 'aace_context.md'), 'utf-8');
      prompt = fs.readFileSync(path.join(this.dataDir, 'aace_context_prompt.txt'), 'utf-8');
    } else {
      throw new Error('Invalid guideline for context');
    }

    prompt += `\n### Dataset:\n${context}`;
    prompt += `\n### Patient Information:\n${patientDetails}`;
    return prompt;
  }

  generatePromptWithoutContext(patientDetails: string): string {
    const prompt = fs.readFileSync(path.join(this.dataDir, 'openai_prompt.txt'), 'utf-8');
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
    diabetes_type?: string;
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
      const meds: string[] = [];
      const investigations: string[] = [];
      const notes: string[] = [];
      console.log(patientDetails)
      const patientText = Object.entries(patientDetails)
      .map(([key, value]) => `${key}: ${value === null ? 'None' : value}`)
      .join('\n');
      console.log(patientText);
      // Build prompt using guidelines parameter
      let prompt = '';
      if (patientDetails.guidelines === 'NICE' || patientDetails.guidelines === 'AACE') {
        prompt = this.generatePromptWithContext(patientText, patientDetails.guidelines);
      } else {
        prompt = this.generatePromptWithoutContext(patientText);
      }

      // Send the prompt as user message to OpenAI
      const completion = await this.openai.chat.completions.create({
        model: 'gpt-5-mini', // Change as per your model, e.g. 'gpt-5-mini'
        messages: [{ role: 'user', content: prompt }],
        temperature: 1,
      });

      const rawOutput = completion.choices[0].message?.content || '';

      // Parse JSON response
      let jsonResponse;
      try {
        jsonResponse = JSON.parse(rawOutput);
      } catch (error) {
        return {
          error: 'Failed to parse model response as JSON',
          rawOutput,
          parseError: (error as Error).message,
        };
      }
      console.log(jsonResponse);
      return jsonResponse;
    } catch (error) {
      throw new HttpException(
        `Error processing patient assessment: ${(error as Error).message || error}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  
}


