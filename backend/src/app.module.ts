import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DoctorsModule } from './doctors/doctors.module';
import { PatientsModule } from './patients/patients.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { SoapNotesModule } from './soap-notes/soap-notes.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    DoctorsModule,
    PatientsModule,
    AppointmentsModule,
    SoapNotesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}