import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class DoctorsService {
  constructor(private prisma: PrismaService) {}

  async signup(createDoctorDto: CreateDoctorDto) {
    const {
      firstName,
      lastName,
      fullName,
      email,
      phoneNumber,
      gender,
      department,
      experience,
      avatar,
      isAvailable,
      specialization,
      password,
    } = createDoctorDto;

    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new UnauthorizedException('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password || 'defaultPassword123', 10);

    // Create User first
    const user = await this.prisma.user.create({
      data: {
        firstName,
        lastName,
        fullName: fullName || `${firstName} ${lastName}`,
        email,
        phoneNumber,
        gender,
        password: hashedPassword,
      },
    });

    // Create Doctor with userId
    const doctor = await this.prisma.doctor.create({
      data: {
        userId: user.id,
        specialization,
        experience,
        isAvailable,
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            firstName: true,
            lastName: true,
            email: true,
            phoneNumber: true,
            gender: true,
          },
        },
      },
    });

    return {
      id: doctor.id,
      email: doctor.user.email,
      name: doctor.user.fullName,
      doctorId: doctor.id,
      specialization: doctor.specialization,
    };
  }

  async login(loginDto: { email: string; password: string }) {
    const { email, password } = loginDto;

    // Find user by email
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        doctor: true,
      },
    });

    if (!user || !user.doctor) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      id: user.doctor.id,
      email: user.email,
      name: user.fullName,
      doctorId: user.doctor.id,
      specialization: user.doctor.specialization,
    };
  }

  async create(createDoctorDto: CreateDoctorDto) {
    // Split user and doctor fields
    const {
      firstName,
      lastName,
      fullName,
      email,
      phoneNumber,
      gender,
      department,
      experience,
      avatar,
      isAvailable,
      specialization,
    } = createDoctorDto;

    // Create User first
    const user = await this.prisma.user.create({
      data: {
        firstName,
        lastName,
        fullName: fullName || `${firstName} ${lastName}`,
        email,
        phoneNumber,
        gender,
        password: 'defaultPassword123', // TODO: Replace with secure password logic
      },
    });

    // Create Doctor with userId
    return this.prisma.doctor.create({
      data: {
        userId: user.id,
        specialization,
        department,
        experience,
        isAvailable,
      },
      include: {
        user: {
          select: {
            fullName: true,
            firstName: true,
            lastName: true,
            email: true,
            phoneNumber: true,
            gender: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.doctor.findMany({
      include: {
        user: {
          select: {
            fullName: true,
            firstName: true,
            lastName: true,
            email: true,
            phoneNumber: true,
            gender: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            fullName: true,
            email: true,
            phoneNumber: true,
            gender: true,
            address: true,
          },
        },
      },
    });

    if (!doctor) {
      throw new NotFoundException(`Doctor with ID ${id} not found`);
    }

    return doctor;
  }

  async update(id: string, updateDoctorDto: UpdateDoctorDto) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });

    if (!doctor) {
      throw new NotFoundException(`Doctor with ID ${id} not found`);
    }

    // Separate user and doctor fields
    const {
      firstName,
      lastName,
      fullName,
      email,
      phoneNumber,
      gender,
      specialization,
      department,
      experience,
      isAvailable,
      ...otherFields
    } = updateDoctorDto;

    // Update user fields if provided
    const userUpdateData: any = {};
    if (firstName !== undefined) userUpdateData.firstName = firstName;
    if (lastName !== undefined) userUpdateData.lastName = lastName;
    if (fullName !== undefined) userUpdateData.fullName = fullName;
    if (email !== undefined) userUpdateData.email = email;
    if (phoneNumber !== undefined) userUpdateData.phoneNumber = phoneNumber;
    if (gender !== undefined) userUpdateData.gender = gender;

    // Update doctor fields if provided
    const doctorUpdateData: any = {};
    if (specialization !== undefined) doctorUpdateData.specialization = specialization;
    if (department !== undefined) doctorUpdateData.department = department;
    if (experience !== undefined) doctorUpdateData.experience = experience;
    if (isAvailable !== undefined) doctorUpdateData.isAvailable = isAvailable;

    // Update user if there are user fields to update
    if (Object.keys(userUpdateData).length > 0) {
      await this.prisma.user.update({
        where: { id: doctor.userId },
        data: userUpdateData,
      });
    }

    // Update doctor
    const updatedDoctor = await this.prisma.doctor.update({
      where: { id },
      data: doctorUpdateData,
      include: {
        user: {
          select: {
            fullName: true,
            firstName: true,
            lastName: true,
            email: true,
            phoneNumber: true,
            gender: true,
          },
        },
      },
    });

    return updatedDoctor;
  }

  async remove(id: string) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
    });

    if (!doctor) {
      throw new NotFoundException(`Doctor with ID ${id} not found`);
    }

    await this.prisma.doctor.delete({
      where: { id },
    });

    return { message: 'Doctor deleted successfully' };
  }
}