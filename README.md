# PlanCompare

PlanCompare is a web application that helps benefits analysts compare an employer's current health insurance plan with candidate plans to evaluate cost and drug coverage alignment. The application enables data-driven decision making by analyzing utilization patterns, formulary coverage, and cost implications across multiple plan options.

## Frontend

### Technology Stack
- Angular 17+
- TypeScript
- Angular Material (SCSS theme)
- RxJS for reactive programming
- Reactive Forms for user input validation
- Chart.js for data visualization

### Key Features
- **Reactive Forms**: Form validation and data binding for upload and plan selection
- **HttpClient**: API communication with backend services
- **Error Interceptor**: Global error handling with Material SnackBar notifications
- **Lazy Loading**: Feature modules loaded on-demand via routing
- **Material Design**: Responsive UI components (tables, cards, expansion panels, snackbars, stepper)
- **Data Visualization**: Chart.js integration for PMPM bar charts and drug coverage heatmaps
- **Navigation Stepper**: Multi-step workflow with progress tracking and conditional access

### Key Files

**Core Services**
- `src/app/core/services/api.service.ts` - Centralized API client for all backend endpoints
- `src/app/core/interceptors/error.interceptor.ts` - Global HTTP error handling

**Feature Module: Plan Compare**
- `src/app/features/plan-compare/pages/upload-page/` - CSV upload interface
- `src/app/features/plan-compare/pages/select-page/` - Plan selection with multi-select
- `src/app/features/plan-compare/pages/results-page/` - Comparison results display
- `src/app/features/plan-compare/components/results-table/` - Material table with plan metrics
- `src/app/features/plan-compare/components/summary-cards/` - Key insights (best value, best coverage)
- `src/app/features/plan-compare/components/drug-details/` - Expandable drug-level breakdown
- `src/app/features/plan-compare/components/navigation-stepper/` - Multi-step navigation with progress tracking
- `src/app/features/plan-compare/components/cost-coverage-scatter/` - PMPM bar chart visualization
- `src/app/features/plan-compare/components/drug-heatmap/` - Drug coverage heatmap visualization

**Shared Models**
- `src/app/shared/models/plan.model.ts` - Plan entity interface
- `src/app/shared/models/comparison.model.ts` - Comparison request/response DTOs
- `src/app/shared/models/upload.model.ts` - Upload response DTO

## Backend

### Technology Stack
- Spring Boot 3.2.0
- Spring Data JPA
- Spring Web (REST)
- Bean Validation
- Maven build system

### Architecture
- **Controller Layer**: REST endpoints with CORS configuration
- **Service Layer**: Business logic and comparison algorithms
- **Repository Layer**: Data access with JPA repositories
- **Model Layer**: JPA entities with bidirectional relationships
- **DTO Layer**: Data transfer objects for API requests/responses

### Key Components

**Controllers**
- `PlanController` - Plan management endpoints
- `DrugController` - Drug catalog endpoints
- `UtilizationController` - CSV upload and utilization data management
- `ComparisonController` - Plan comparison endpoint

**Services**
- `PlanService` - Plan retrieval operations
- `DrugService` - Drug catalog operations
- `UtilizationService` - Employer utilization data management
- `ComparisonService` - Core comparison algorithm computing costs, coverage, and restrictions

**Repositories**
- `PlanRepository`, `DrugRepository`, `FormularyEntryRepository` - JPA repositories
- `EmployerRepository`, `EmployerUtilizationRepository` - Employer data access

**Configuration**
- `CorsConfig` - CORS filter for Angular frontend (http://localhost:4200)
- `GlobalExceptionHandler` - Centralized error handling with structured responses

### API Endpoints

**Plans**
- `GET /api/plans` - Retrieve all available plans
- `GET /api/plans/{id}` - Get plan by ID

**Drugs**
- `GET /api/drugs` - Retrieve all drugs in catalog
- `GET /api/drugs/{id}` - Get drug by ID

**Utilization**
- `POST /api/utilization/upload` - Upload CSV utilization data (multipart/form-data)
  - Parameters: `file` (CSV), `employerName` (string)
  - Returns: `UploadResponse` with employerId, message, recordCount
- `GET /api/utilization/employer/{employerId}` - Get utilization records for employer

**Comparison**
- `POST /api/reports/compare` - Compare plans against employer utilization
  - Request Body: `ComparisonRequest` (currentPlanId, candidatePlanIds[], employerId)
  - Returns: `ComparisonResponse` with current plan, candidate plans, and summary insights

## Database

### Technology
- PostgreSQL 17
- JPA/Hibernate for ORM
- Database schema auto-generated from entities (ddl-auto: update)
- Seed data loaded from data.sql on startup

### Data Model

**Entities**
- `Plan` - Health insurance plans (name, carrier, planType, description)
- `Drug` - Prescription drugs (name, NDC, therapeuticClass)
- `FormularyEntry` - Drug coverage rules per plan (tier, copay, coinsurance, PA/ST flags, covered status)
- `Employer` - Client organizations
- `EmployerUtilization` - Drug utilization records (drugName, quantity, members, cashPrice, annualCost)

**Relationships**
- Plan 1:N FormularyEntry
- Drug 1:N FormularyEntry
- Employer 1:N EmployerUtilization

### Seed Data
The application includes pre-seeded demo data in `data.sql`:
- 5 health insurance plans (BlueCross, Aetna, Cigna)
- 10 common prescription drugs
- Formulary entries with varying coverage levels (70% to 100%)
- Different cost structures (copay-based, coinsurance-based)
- Varying restrictions (PA/ST requirements, uncovered drugs)

**Plan Coverage Summary**
- BlueCross Basic HMO: 90% coverage, moderate copays, some PA/ST
- BlueCross Premium PPO: 100% coverage, lowest copays, no restrictions
- Aetna Standard: 80% coverage, higher copays, more PA/ST
- Aetna Value HMO: 70% coverage, highest copays, 3 uncovered drugs
- Cigna HDHP: 80% coverage, coinsurance-based, 2 uncovered drugs

## Setup

### Prerequisites
- Java 17+
- Node.js 18+
- Maven 3.6+
- PostgreSQL 17+ (running on localhost:5432)

### Database Setup
1. Create PostgreSQL database:
   ```sql
   CREATE DATABASE plancompare;
   ```
2. Update connection details in `backend/src/main/resources/application.yml` if needed:
   - Default: localhost:5432, username: postgres, password: postgres

### Backend
```bash
cd backend
mvn clean spring-boot:run
```
Server starts on http://localhost:8080
- Tables are created automatically on first run
- Seed data is loaded from `data.sql`

### Frontend
```bash
cd frontend
npm install
ng serve
```
Application runs on http://localhost:4200

## Usage

1. **Upload Data**: Upload CSV file with utilization data (format: DrugName, Qty, Members, CashPrice)
   - Enter employer name
   - Select CSV file and upload
2. **Select Plans**: Choose current plan and candidate plans for comparison
   - Must select at least one candidate plan
3. **View Results**: Review comparison results including:
   - Summary cards with key metrics (best value, best coverage)
   - PMPM bar chart showing cost per member per month
   - Drug coverage heatmap across all plans
   - Detailed comparison table with expandable drug-level breakdown
   - Export functionality to download results as CSV

Sample CSV file available in `/sample-data/utilization-sample.csv`

## Features

### Comparison Metrics
- Annual cost calculation based on formulary coverage
- Coverage percentage (drugs covered vs total drugs)
- Prior Authorization (PA) and Step Therapy (ST) requirement counts
- Cost Per Member Per Month (PMPM) calculation
- Best value and best coverage plan identification

### Visualizations
- **PMPM Bar Chart**: Compare monthly cost per member across plans with color-coded bars (current plan, best value, candidates)
- **Drug Coverage Heatmap**: Visual matrix showing coverage status for each drug across all plans with tier and restriction indicators
