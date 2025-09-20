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
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { SoapNotesService } from './soap-notes.service';
import { CreateSoapNoteDto } from './dto/create-soap-note.dto';
import { UpdateSoapNoteDto } from './dto/update-soap-note.dto';

@ApiTags('soap-notes')
@Controller('soap-notes')
export class SoapNotesController {
  constructor(private readonly soapNotesService: SoapNotesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new SOAP note' })
  @ApiBody({ type: CreateSoapNoteDto })
  @ApiResponse({
    status: 201,
    description: 'SOAP note created successfully',
    type: CreateSoapNoteDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid data provided',
  })
  create(@Body() createSoapNoteDto: CreateSoapNoteDto) {
    return this.soapNotesService.create(createSoapNoteDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all SOAP notes' })
  @ApiResponse({
    status: 200,
    description: 'List of all SOAP notes retrieved successfully',
  })
  findAll() {
    return this.soapNotesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a SOAP note by ID' })
  @ApiParam({ name: 'id', description: 'SOAP note ID', type: 'string' })
  @ApiResponse({
    status: 200,
    description: 'SOAP note found successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'SOAP note not found',
  })
  findOne(@Param('id') id: string) {
    return this.soapNotesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a SOAP note' })
  @ApiParam({ name: 'id', description: 'SOAP note ID', type: 'string' })
  @ApiBody({ type: UpdateSoapNoteDto })
  @ApiResponse({
    status: 200,
    description: 'SOAP note updated successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'SOAP note not found',
  })
  update(@Param('id') id: string, @Body() updateSoapNoteDto: UpdateSoapNoteDto) {
    return this.soapNotesService.update(id, updateSoapNoteDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a SOAP note' })
  @ApiParam({ name: 'id', description: 'SOAP note ID', type: 'string' })
  @ApiResponse({
    status: 200,
    description: 'SOAP note deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'SOAP note not found',
  })
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string) {
    return this.soapNotesService.remove(id);
  }
}