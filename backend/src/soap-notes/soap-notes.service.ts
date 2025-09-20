import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSoapNoteDto } from './dto/create-soap-note.dto';
import { UpdateSoapNoteDto } from './dto/update-soap-note.dto';

@Injectable()
export class SoapNotesService {
  constructor(private prisma: PrismaService) {}

  async create(createSoapNoteDto: CreateSoapNoteDto) {
    return this.prisma.soapNote.create({
      data: createSoapNoteDto,
      include: {
        appointment: {
          include: {
            patient: {
              include: {
                user: {
                  select: {
                    fullName: true,
                    email: true,
                  },
                },
              },
            },
            doctor: {
              include: {
                user: {
                  select: {
                    fullName: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.soapNote.findMany({
      include: {
        appointment: {
          include: {
            patient: {
              include: {
                user: {
                  select: {
                    fullName: true,
                    email: true,
                  },
                },
              },
            },
            doctor: {
              include: {
                user: {
                  select: {
                    fullName: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const soapNote = await this.prisma.soapNote.findUnique({
      where: { id },
      include: {
        appointment: {
          include: {
            patient: {
              include: {
                user: {
                  select: {
                    fullName: true,
                    email: true,
                  },
                },
              },
            },
            doctor: {
              include: {
                user: {
                  select: {
                    fullName: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!soapNote) {
      throw new NotFoundException(`SOAP note with ID ${id} not found`);
    }

    return soapNote;
  }

  async update(id: string, updateSoapNoteDto: UpdateSoapNoteDto) {
    const soapNote = await this.prisma.soapNote.findUnique({
      where: { id },
    });

    if (!soapNote) {
      throw new NotFoundException(`SOAP note with ID ${id} not found`);
    }

    return this.prisma.soapNote.update({
      where: { id },
      data: updateSoapNoteDto,
      include: {
        appointment: {
          include: {
            patient: {
              include: {
                user: {
                  select: {
                    fullName: true,
                    email: true,
                  },
                },
              },
            },
            doctor: {
              include: {
                user: {
                  select: {
                    fullName: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async remove(id: string) {
    const soapNote = await this.prisma.soapNote.findUnique({
      where: { id },
    });

    if (!soapNote) {
      throw new NotFoundException(`SOAP note with ID ${id} not found`);
    }

    await this.prisma.soapNote.delete({
      where: { id },
    });

    return { message: 'SOAP note deleted successfully' };
  }
}