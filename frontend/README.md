# Diabetes Management Application - Frontend

This is the frontend application for the Diabetes Management System built with Angular.

## Prerequisites

Before setting up the frontend, make sure you have the following installed:
- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **Angular CLI** (version 17 or higher)

## Setup Instructions

### 1. Install Dependencies

First, navigate to the frontend directory and install the required dependencies:

```bash
cd frontend
yarn install
```

### 2. Environment Configuration

Create or update the environment files:

**For development (`src/environments/environment.ts`):**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api' // Backend API URL
};
```

**For production (`src/environments/environment.prod.ts`):**
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/api' // Production API URL
};
```

### 3. Backend Setup

Make sure the backend server is running before starting the frontend:

```bash
# In the backend directory
cd ../backend
yarn install
yarn start:dev
```

### 4. Run the Frontend Application

Start the development server:

```bash
# In the frontend directory
yarn start
```

The application will be available at `http://localhost:4200`

### 5. Build for Production

To create a production build:

```bash
yarn build
```

The built files will be in the `dist/` directory.

## Available Scripts

- `yarn start` - Start the development server
- `yarn build` - Build the application for production
- `yarn test` - Run unit tests
- `yarn lint` - Run linting
- `yarn e2e` - Run end-to-end tests

## Project Structure

```
src/
├── app/
│   ├── components/     # Reusable components
│   ├── pages/         # Page components
│   ├── services/      # API services
│   ├── guards/        # Route guards
│   ├── interceptors/  # HTTP interceptors
│   └── models/        # TypeScript interfaces
├── assets/            # Static assets
└── environments/      # Environment configurations
```

## Development Notes

- The application uses Angular Material for UI components
- Authentication is handled through JWT tokens
- API calls are proxied to the backend during development
- The application supports both doctor and patient roles 


### Promt to generate dataset

add notes related to medicines recommendations.
add investigations(lab tests) related to symptoms
Provide specific dose/strength/quantity of medicines and how many times in a day.
Always suggest does/strength/quantity
The "reason" field must quote the exact text from the dataset. Add bullets point for single or multiple reasons.

use only provided document for output.
convert the document into following md format
## Glimepiride

- **Quantity/Dose/Strength:** 2 mg once daily
- **Conditions:** Alternative or add-on therapy
- **Reason:**
    - "Sulfonylureas are associated with risk of hypoglycemia and weight gain; their use should be limited"
- **Reference:** Page# 15



### Important notes
- types of diets patient is taking.
- foods => how much in a day

output
- diet plan in output


### API cost
aace document cost per api
original md document + prompt = 8082+468 = , cost = $0.03
context + prompt = 2419+468, cost $0.01

nice document cost per api
original md document + prompt = 15654+383 = 16037, cost $0.05
context + prompt = 1216+383 = 1599, cost = $0.01

ADA 2025
original md document token + prompt = 92365 + 468, cost = $0.31


### Original document cost
### Updated Document Cost (250 Output Tokens)

| Document       | Tokens  | Input Cost (USD) | Output Tokens | Output Cost (USD) | Total Cost (USD) |
|----------------|---------|------------------|---------------|-------------------|------------------|
| **AACE**       | 9,018   | 0.00225          | 250           | 0.00053           | 0.00278          |
| **NICE**       | 16,037  | 0.00401          | 250           | 0.00053           | 0.00454          |
| **ADA 2025**   | 93,301  | 0.02333          | 250           | 0.00053           | 0.02386          |
| **Total**      | 117,420 | 0.02959          | 750           | 0.00159           | 0.03118          |



### 50 api calls per day cost
| Document | Type                  | Tokens per API | Input Cost per API (USD) | Output Tokens | Output Cost per API (USD) | Total Cost per API (USD) | API Calls per Day | Total Daily Cost (USD) |
|----------|----------------------|----------------|---------------------------|---------------|---------------------------|--------------------------|------------------|------------------------|
| **AACE** | Original + Prompt     | 8,550          | 0.03                      | 250           | 0.00053                   | 0.03053                  | 50               | 1.53                   |
| **AACE** | Context + Prompt      | 2,887          | 0.01                      | 250           | 0.00053                   | 0.01053                  | 50               | 0.53                   |
| **NICE** | Original + Prompt     | 16,037         | 0.05                      | 250           | 0.00053                   | 0.05053                  | 50               | 2.53                   |
| **NICE** | Context + Prompt      | 1,599          | 0.01                      | 250           | 0.00053                   | 0.01053                  | 50               | 0.53                   |
| **Total**| —                    | —              | —                         | —             | —                         | —                        | —                | **5.12**               |


### Fine Tuning gpt-4.1-mini

| Task                     | Tokens       | Cost per 1M Tokens | Total Cost (USD) |
|---------------------------|-------------|------------------|----------------|
| **Inference (input)**     | 117,420     | $0.40            | $0.04697       |
| **Inference (output)**    | 500         | $1.60            | $0.00080       |
| **Fine-tuning (epoch 1)** | 117,420     | $5.00            | $0.5871        |
| **Fine-tuning (5 epochs)**| 587,100     | $5.00            | $2.9355        |
| **Total**                 | —           | —                | **$2.9834**    |


### After fine-tuning cost per 50 calls
| Document | Prompt Tokens | Output Tokens | Cost per API Call (USD) | 50 Calls per Day (USD) |
|----------|---------------|---------------|------------------------|-----------------------|
| **AACE** | 468           | 500           | 0.00112                | 0.056                 |
| **NICE** | 383           | 500           | 0.00110                | 0.055                 |
| **Total**| —             | —             | —                      | 0.111                 |
