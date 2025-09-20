# Mini Prevcare Backend

A NestJS-based backend API for the Mini Prevcare healthcare management system.

## Features

- **NestJS Framework**: Modern, scalable Node.js framework
- **Swagger Documentation**: Interactive API documentation at `/api/docs`
- **Prisma ORM**: Type-safe database operations
- **Validation**: Request validation using class-validator
- **CORS Enabled**: Cross-origin resource sharing support

## API Endpoints

### Doctors
- `GET /doctors` - Get all doctors
- `GET /doctors/:id` - Get doctor by ID
- `POST /doctors` - Create a new doctor
- `PATCH /doctors/:id` - Update doctor
- `DELETE /doctors/:id` - Delete doctor

### Patients
- `GET /patients` - Get all patients
- `GET /patients/:id` - Get patient by ID
- `POST /patients` - Create a new patient
- `PATCH /patients/:id` - Update patient
- `DELETE /patients/:id` - Delete patient

### Appointments
- `GET /appointments` - Get all appointments
- `GET /appointments/:id` - Get appointment by ID
- `POST /appointments` - Create a new appointment
- `PATCH /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Delete appointment

### SOAP Notes
- `GET /soap-notes` - Get all SOAP notes
- `GET /soap-notes/:id` - Get SOAP note by ID
- `POST /soap-notes` - Create a new SOAP note
- `PATCH /soap-notes/:id` - Update SOAP note
- `DELETE /soap-notes/:id` - Delete SOAP note

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory with the following variables:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/mini_prevcare?schema=public"

# Server
PORT=3000
NODE_ENV=development

# JWT (if needed later)
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h
```

### 3. Database Setup
```bash
# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Open Prisma Studio (optional)
npm run prisma:studio
```

### 4. Development
```bash
# Start development server
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod
```

## API Documentation

Once the server is running, visit `http://localhost:3000/api/docs` to access the interactive Swagger documentation.

## Project Structure

```
src/
├── app.module.ts          # Main application module
├── main.ts               # Application entry point
├── prisma/               # Database service
│   ├── prisma.module.ts
│   └── prisma.service.ts
├── doctors/              # Doctors module
│   ├── dto/
│   ├── doctors.controller.ts
│   ├── doctors.service.ts
│   └── doctors.module.ts
├── patients/             # Patients module
│   ├── dto/
│   ├── patients.controller.ts
│   ├── patients.service.ts
│   └── patients.module.ts
├── appointments/         # Appointments module
│   ├── dto/
│   ├── appointments.controller.ts
│   ├── appointments.service.ts
│   └── appointments.module.ts
└── soap-notes/          # SOAP notes module
    ├── dto/
    ├── soap-notes.controller.ts
    ├── soap-notes.service.ts
    └── soap-notes.module.ts
```

## Technologies Used

- **NestJS**: Progressive Node.js framework
- **Prisma**: Next-generation ORM
- **Swagger**: API documentation
- **class-validator**: Validation decorators
- **TypeScript**: Type-safe JavaScript
