import { PrismaClient, AppointmentStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clean existing
  await prisma.soapNote.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('Password123!', 10);

  // Create doctors
  const drAliceUser = await prisma.user.create({
    data: {
      email: 'alice@clinic.test',
      password: passwordHash,
      phoneNumber: '+1-555-1000',
      fullName: 'Alice Carter',
      firstName: 'Alice',
      lastName: 'Carter',
      gender: 'female'
    }
  });
  const drBobUser = await prisma.user.create({
    data: {
      email: 'bob@clinic.test',
      password: passwordHash,
      phoneNumber: '+1-555-1001',
      fullName: 'Bob Nguyen',
      firstName: 'Bob',
      lastName: 'Nguyen',
      gender: 'male'
    }
  });

  const drAlice = await prisma.doctor.create({ data: { userId: drAliceUser.id, specialization: 'Cardiology' } });
  const drBob = await prisma.doctor.create({ data: { userId: drBobUser.id, specialization: 'Dermatology' } });

  // Create patients
  const patJaneUser = await prisma.user.create({
    data: {
      email: 'jane@patient.test',
      password: passwordHash,
      phoneNumber: '+1-555-2000',
      fullName: 'Jane Doe',
      firstName: 'Jane',
      lastName: 'Doe',
      gender: 'female',
      dateOfBirth: new Date('1990-04-12'),
      address: '123 Main St, Springfield'
    }
  });
  const patJohnUser = await prisma.user.create({
    data: {
      email: 'john@patient.test',
      password: passwordHash,
      phoneNumber: '+1-555-2001',
      fullName: 'John Smith',
      firstName: 'John',
      lastName: 'Smith',
      gender: 'male',
      dateOfBirth: new Date('1985-09-01'),
      address: '456 Oak Ave, Springfield'
    }
  });

  const jane = await prisma.patient.create({ data: { userId: patJaneUser.id, bloodType: 'O+' } });
  const john = await prisma.patient.create({ data: { userId: patJohnUser.id, bloodType: 'A-' } });

  // Appointments
  const appt1 = await prisma.appointment.create({
    data: {
      date: new Date(Date.now() + 2 * 60 * 60 * 1000),
      status: AppointmentStatus.SCHEDULED,
      patientId: jane.id,
      doctorId: drAlice.id,
      notes: 'Initial consultation'
    }
  });

  const appt2 = await prisma.appointment.create({
    data: {
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      status: AppointmentStatus.COMPLETED,
      patientId: john.id,
      doctorId: drBob.id,
      notes: 'Follow-up visit'
    }
  });

  // SOAP note for completed appointment
  await prisma.soapNote.create({
    data: {
      appointmentId: appt2.id,
      subjective: 'Patient reports improvement but occasional rash persists.',
      objective: 'Skin exam shows mild erythema on forearms.',
      assessment: 'Atopic dermatitis, improved.',
      plan: 'Continue topical corticosteroids PRN. Moisturize twice daily.',
      dialogMessages: [
        { role: 'doctor', text: 'How are you doing with the cream?' },
        { role: 'patient', text: 'Much better, but still itchy at times.' }
      ] as any
    }
  });

  console.log('Seed completed');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

