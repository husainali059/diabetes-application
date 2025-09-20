import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { RecommendationsDto, RecommendationsResponseDto } from './dto/recommendations.dto';

@ApiTags('patients')
@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new patient' })
  @ApiBody({ type: CreatePatientDto })
  @ApiResponse({
    status: 201,
    description: 'Patient created successfully',
    type: CreatePatientDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid data provided',
  })
  create(@Body() createPatientDto: CreatePatientDto) {
    return this.patientsService.create(createPatientDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all patients' })
  @ApiResponse({
    status: 200,
    description: 'List of all patients retrieved successfully',
  })
  findAll() {
    return this.patientsService.findAll();
  }

  @Get('with-last-visit')
  @ApiOperation({ summary: 'Get all patients with their last visit information' })
  @ApiResponse({
    status: 200,
    description: 'List of all patients with last visit information retrieved successfully',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  findWithLastVisit() {
    return this.patientsService.findWithLastVisit();
  }

  @Get('search')
  @ApiOperation({ summary: 'Search patients by name, email, or phone number' })
  @ApiQuery({ 
    name: 'q', 
    description: 'Search query (name, email, or phone number)',
    example: 'john',
    required: true 
  })
  @ApiResponse({
    status: 200,
    description: 'Search results retrieved successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Search query is required',
  })
  search(@Query('q') query: string) {
    if (!query || query.trim() === '') {
      throw new Error('Search query is required');
    }
    return this.patientsService.search(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a patient by ID' })
  @ApiParam({ name: 'id', description: 'Patient ID', type: 'string' })
  @ApiResponse({
    status: 200,
    description: 'Patient found successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Patient not found',
  })
  findOne(@Param('id') id: string) {
    return this.patientsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a patient' })
  @ApiParam({ name: 'id', description: 'Patient ID', type: 'string' })
  @ApiBody({ type: UpdatePatientDto })
  @ApiResponse({
    status: 200,
    description: 'Patient updated successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Patient not found',
  })
  update(@Param('id') id: string, @Body() updatePatientDto: UpdatePatientDto) {
    return this.patientsService.update(id, updatePatientDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a patient' })
  @ApiParam({ name: 'id', description: 'Patient ID', type: 'string' })
  @ApiResponse({
    status: 200,
    description: 'Patient deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Patient not found',
  })
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string) {
    return this.patientsService.remove(id);
  }

  @Post('recommendations')
  @ApiOperation({ summary: 'Generate medicine recommendations using LLM' })
  @ApiBody({ type: RecommendationsDto })
  @ApiResponse({
    status: 200,
    description: 'Recommendations generated successfully',
    type: RecommendationsResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid data provided',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  generateRecommendations(@Body() patientDetails: RecommendationsDto) {
    return this.patientsService.generateRecommendations(patientDetails);
  }
}