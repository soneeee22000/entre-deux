<div align="center">

# Entre Deux

**FHIR-native AI companion for chronic condition patients**

_Filling the gap between doctor appointments with consent-first, audit-logged intelligence_

[![CI](https://github.com/soneeee22000/entre-deux/actions/workflows/ci.yml/badge.svg)](https://github.com/soneeee22000/entre-deux/actions/workflows/ci.yml)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)](https://python.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![FHIR](https://img.shields.io/badge/FHIR-R5-E44D26)](https://hl7.org/fhir/R5/)
[![Mistral AI](https://img.shields.io/badge/Mistral_AI-Small_4_+_Voxtral-FF7000)](https://mistral.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**[Live Demo](https://entre-deux-web-102991984200.us-central1.run.app)** &nbsp;·&nbsp; **[Run locally in 60 seconds](#quick-start-docker)** &nbsp;·&nbsp; Demo login: `sophie@entredeux.demo` / `sophie2024!`

<br/>

<img src="docs/screenshots/01-dashboard-desktop.png" alt="Entre Deux dashboard — Sophie Martin's 3-month diabetes journey" width="900" />

</div>

---

## The Problem

Patients with chronic conditions see their specialist every **3-6 months**. Between visits, they're alone:

- They can't interpret their lab results
- They forget symptoms to report
- They carry the emotional weight of managing their condition in silence
- When they finally see their doctor, **60% blank out**

**11 million** informal caregivers in France manage someone else's health with no tools to help.

## The Solution

**Entre Deux** is an AI-powered health companion that helps patients **understand**, **remember**, and **prepare** between doctor appointments. Built consent-first on FHIR R5, powered by Mistral AI, designed for the French B2B2C healthcare market.

```mermaid
graph LR
    A["Patient photographs<br/>lab results"] --> B["AI extracts &<br/>explains in French"]
    C["Patient journals<br/>(voice or text)"] --> D["AI structures symptoms<br/>& responds with empathy"]
    B --> E["Visit Brief PDF<br/>for the doctor"]
    D --> E
    E --> F["Prepared<br/>appointment"]

    style A fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style B fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style C fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style D fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style E fill:#8b6f47,stroke:#3d2e1f,color:#fffbf5
    style F fill:#6b8f71,stroke:#3d2e1f,color:#fffbf5
```

## Features

### Lab Result Translator

Patient photographs their blood work. **Mistral OCR** extracts LOINC-coded observations, creates a FHIR DiagnosticReport, and **Mistral Small** explains in plain French. Results are grouped by test type with trend arrows, color-coded severity, and visual range bars.

### Voice & Text Journal

Between appointments, patients describe how they feel -- by voice (**Voxtral** transcription) or text. AI structures it into a FHIR QuestionnaireResponse with symptoms, emotional state, severity, and an empathetic response in French.

### Visit Brief with PDF Export

Before the next appointment, AI generates a FHIR Composition with 4 sections: key changes, symptom evolution, lab trends, and suggested questions for the doctor. Downloadable as a formatted PDF.

### Patient-Friendly Analytics

Lab results are presented with traffic-light color coding (green/amber/red), trend arrows showing improvement, horizontal range bars, and plain-language French explanations -- designed for patients with low health literacy.

### JWT Auth + Patient Isolation

Per-user accounts with JWT access/refresh tokens. Patient data is fully isolated -- one patient cannot access another's records.

### Consent + Audit Trail

Every AI interaction requires explicit patient consent (FHIR Consent). Every AI call is audit-logged (FHIR AuditEvent). Designed for **GDPR**, **HDS**, and **CE marking** compliance.

### PWA with Offline Support

Installable as a Progressive Web App on mobile devices. Service worker caches the app shell for offline access. Standalone display mode.

---

## Screenshots

> All screenshots show real demo data from `python -m scripts.seed_demo` — Sophie Martin, a fictional patient with a 3-month diabetes journey.

### Lab Results — grouped trends, range bars, plain-French explanations

<img src="docs/screenshots/02-lab-results-desktop.png" alt="Lab Results — HbA1c trending 8.2 → 7.6 → 7.1%, Glucose à jeun 8.5 → 7.2 → 6.1 mmol/L, with traffic-light range bars" width="900" />

HbA1c, fasting glucose, cholesterol and creatinine grouped per LOINC code with trend arrows (`En amelioration` / `En hausse`), traffic-light range bars, and the latest value highlighted.

### Voice + Text Journal — empathetic AI responses

<img src="docs/screenshots/03-journal-desktop.png" alt="Journal — Sophie's 6 entries showing emotional journey from overwhelm to recovery" width="900" />

Patients write or record how they feel. Voxtral transcribes audio, Mistral Small structures the entry into a FHIR `QuestionnaireResponse` (symptoms, emotional state, severity) and replies in empathetic French.

### Visit Brief — generate FHIR Composition + PDF export

<img src="docs/screenshots/04-visit-brief-desktop.png" alt="Visit Brief — date range picker plus list of previously generated briefs" width="900" />

Pick a date range, generate a 4-section visit brief (key changes, symptom evolution, lab trends, suggested questions), and download it as a formatted PDF for the next appointment.

### Settings — consent management

<img src="docs/screenshots/05-settings-desktop.png" alt="Settings page with patient information and consent toggles" width="900" />

GDPR-style consent management: every AI scope is granted explicitly via a FHIR `Consent` resource and can be revoked. Logout clears tokens.

### Mobile-first PWA

<p align="center">
<img src="docs/screenshots/01-dashboard-mobile.png" width="260" alt="Mobile dashboard" />
&nbsp;&nbsp;
<img src="docs/screenshots/02-lab-results-mobile.png" width="260" alt="Mobile lab results" />
&nbsp;&nbsp;
<img src="docs/screenshots/03-journal-mobile.png" width="260" alt="Mobile journal" />
</p>

Installable as a Progressive Web App. 44px touch targets, 16px input font (no iOS auto-zoom), service worker caches the app shell for offline use.

---

## Architecture

```mermaid
graph TB
    subgraph Client["Frontend -- React 19 + TypeScript + PWA"]
        UI["Mobile-First SPA<br/>Tailwind CSS + shadcn/ui"]
    end

    subgraph API["FastAPI Backend"]
        Auth["JWT Auth<br/>+ Patient Isolation"]
        Routes["API Routes<br/>/api/v1/*"]
        Rate["Rate Limiting<br/>slowapi 5/min AI"]
        Consent["Consent Middleware<br/>FHIR Consent check"]
        Services["Service Layer<br/>Lab - Journal - Brief - PDF - Audit"]
        Agents["AI Agent Layer<br/>OCR - Journal - Brief - Transcribe"]
        Repos["Repository Layer<br/>Generic CRUD + custom queries"]
    end

    subgraph AI["Mistral AI"]
        OCR["Mistral OCR 3<br/>Image to Text"]
        Small["Mistral Small 4<br/>Structured JSON"]
        Voxtral["Voxtral Mini<br/>Audio Transcription"]
    end

    subgraph DB["PostgreSQL 16"]
        JSONB["FHIR R5 JSONB<br/>8 tables"]
    end

    UI -->|REST JSON + Multipart| Routes
    Routes --> Auth
    Auth --> Rate
    Rate --> Consent
    Consent --> Services
    Services --> Agents
    Services --> Repos
    Agents --> OCR
    Agents --> Small
    Agents --> Voxtral
    Repos --> JSONB

    style Client fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style API fill:#fffbf5,stroke:#8b6f47,color:#3d2e1f
    style AI fill:#fff3e0,stroke:#d4a574,color:#3d2e1f
    style DB fill:#e8f5e9,stroke:#6b8f71,color:#3d2e1f
```

### AI Agent Pipeline

```mermaid
sequenceDiagram
    participant P as Patient
    participant API as FastAPI
    participant Auth as JWT Auth
    participant CM as Consent<br/>Middleware
    participant S as Service
    participant A as AI Agent
    participant M as Mistral AI
    participant DB as PostgreSQL
    participant AU as Audit

    P->>API: POST /observations/analyze-image
    API->>Auth: Verify JWT token
    Auth->>CM: Check active consent
    CM->>DB: Query ConsentTable
    DB-->>CM: Consent active
    CM-->>API: Authorized
    API->>S: LabResultService.analyze_image()
    S->>A: OCRAgent.extract_lab_results()
    A->>M: Mistral OCR 3 (image)
    M-->>A: Raw text
    A->>M: Mistral Small 4 (parse to JSON)
    M-->>A: Structured results
    A->>AU: Log AuditEvent
    A-->>S: LOINC-coded observations
    S->>DB: Save Observations + DiagnosticReport
    S->>A: ExplanationAgent.explain_results()
    A->>M: Mistral Small 4 (explain)
    M-->>A: French explanation
    A->>AU: Log AuditEvent
    S-->>API: {observations, report, explanation}
    API-->>P: 201 Created
```

### FHIR Data Model

```mermaid
erDiagram
    User ||--|| Patient : "1:1 account"
    Patient ||--o{ Observation : "has lab results"
    Patient ||--o{ QuestionnaireResponse : "writes journal"
    Patient ||--o{ Composition : "receives briefs"
    Patient ||--o{ Consent : "grants consent"
    Patient ||--o{ DiagnosticReport : "gets reports"
    Observation }o--|| DiagnosticReport : "grouped in"
    AuditEvent }o--o| Patient : "tracks AI calls"

    User {
        uuid id PK
        string email UK
        string password_hash
        uuid patient_id FK
    }
    Patient {
        uuid id PK
        string identifier UK
        jsonb fhir_resource
    }
    Observation {
        uuid id PK
        uuid patient_id FK
        string loinc_code
        jsonb fhir_resource
    }
    QuestionnaireResponse {
        uuid id PK
        uuid patient_id FK
        jsonb fhir_resource
    }
    Composition {
        uuid id PK
        uuid patient_id FK
        string composition_type
        jsonb fhir_resource
    }
    Consent {
        uuid id PK
        uuid patient_id FK
        string scope
        boolean active
        jsonb fhir_resource
    }
    AuditEvent {
        uuid id PK
        string patient_ref
        string agent_name
        string model_version
        jsonb fhir_resource
    }
```

---

## Tech Stack

| Layer        | Technology                                                  | Purpose                                                          |
| ------------ | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| **AI**       | Mistral Small 4, Mistral OCR 3, Voxtral Mini                | Structured extraction, empathetic responses, voice transcription |
| **Backend**  | Python 3.12, FastAPI, SQLAlchemy async, Alembic             | FHIR-native REST API with dependency injection                   |
| **Auth**     | JWT (python-jose) + bcrypt (passlib), slowapi rate limiting | Per-user auth with patient data isolation                        |
| **FHIR**     | fhir.resources 8.x (R5), LOINC                              | Clinical data interoperability standard                          |
| **Frontend** | React 19, TypeScript (strict), Tailwind CSS 4, shadcn/ui    | Mobile-first patient PWA interface                               |
| **Database** | PostgreSQL 16, JSONB, asyncpg                               | FHIR resources stored as validated JSONB                         |
| **PDF**      | reportlab                                                   | Visit brief PDF generation                                       |
| **Deploy**   | Docker, Docker Compose                                      | Self-hosted; previously deployed to Cloud Run + Cloud SQL        |
| **Testing**  | pytest (105), vitest (83), Playwright (19)                  | 207 total tests across unit, integration, and E2E                |
| **CI/CD**    | GitHub Actions (4 jobs), Docker Compose                     | Automated lint, mypy strict, test, build, E2E                    |

---

## API Endpoints

### Public (no auth)

| Method | Endpoint                | Description            |
| ------ | ----------------------- | ---------------------- |
| `GET`  | `/api/v1/health`        | Health check (DB + AI) |
| `POST` | `/api/v1/auth/register` | Create account         |
| `POST` | `/api/v1/auth/login`    | Authenticate           |
| `POST` | `/api/v1/auth/refresh`  | Refresh token pair     |

### Protected (JWT required, patient-isolated)

| Method | Endpoint                                        | Description                               | Rate Limit |
| ------ | ----------------------------------------------- | ----------------------------------------- | ---------- |
| `POST` | `/api/v1/patients`                              | Register a new patient                    |            |
| `GET`  | `/api/v1/patients/{id}`                         | Get patient by ID                         |            |
| `GET`  | `/api/v1/patients/{id}/timeline`                | Full patient timeline                     |            |
| `POST` | `/api/v1/observations/analyze-image`            | OCR lab photo into Observations           | 5/min      |
| `POST` | `/api/v1/observations`                          | Create manual observation                 |            |
| `GET`  | `/api/v1/observations/patients/{id}`            | List patient observations                 |            |
| `POST` | `/api/v1/questionnaire-responses`               | Create text journal entry                 | 5/min      |
| `POST` | `/api/v1/questionnaire-responses/audio`         | Voice journal (transcribe + create entry) | 5/min      |
| `GET`  | `/api/v1/questionnaire-responses/patients/{id}` | List journal entries                      |            |
| `POST` | `/api/v1/compositions/visit-brief`              | Generate visit brief                      | 5/min      |
| `GET`  | `/api/v1/compositions/{id}/pdf`                 | Download visit brief as PDF               |            |
| `GET`  | `/api/v1/compositions/patients/{id}`            | List compositions                         |            |
| `POST` | `/api/v1/consents`                              | Record patient consent                    |            |
| `PUT`  | `/api/v1/consents/{id}/revoke`                  | Revoke consent                            |            |
| `GET`  | `/api/v1/consents/patients/{id}`                | List patient consents                     |            |
| `GET`  | `/api/v1/audit-events`                          | List audit trail                          |            |

---

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js 22+
- PostgreSQL 16+ (or Docker)
- [Mistral AI API key](https://console.mistral.ai/)

### Quick Start (Docker)

```bash
git clone https://github.com/soneeee22000/entre-deux.git
cd entre-deux
cp backend/.env.example backend/.env   # add your MISTRAL_API_KEY
docker compose up --build               # backend :8000 | frontend :5173 | postgres :5433
```

### Demo Data

```bash
cd backend && python -m scripts.seed_demo
# Creates Sophie Martin with 3-month diabetes journey:
#   10 lab results, 6 journal entries, 2 visit briefs
#   Login: sophie@entredeux.demo / sophie2024!
```

### Manual Setup

**Backend:**

```bash
cd backend
cp .env.example .env                    # add your MISTRAL_API_KEY + JWT_SECRET_KEY
pip install -r requirements.txt
alembic upgrade head                    # run database migrations
uvicorn src.main:app --reload --port 8000
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev                             # starts at http://localhost:5173
```

### Testing

**207 tests** across 3 layers, enforced by CI on every push.

```mermaid
graph LR
    subgraph CI["GitHub Actions CI Pipeline"]
        direction TB
        B["Backend Job"]
        F["Frontend Job"]
        E["E2E Job"]
        D["Docker Job"]
    end

    B --> B1["ruff check"]
    B --> B2["mypy --strict"]
    B --> B3["pytest 105 tests<br/>coverage >= 80%"]

    F --> F1["eslint"]
    F --> F2["vitest 83 tests"]
    F --> F3["tsc + vite build"]

    E --> E1["Playwright<br/>19 E2E tests"]

    D --> D1["docker compose<br/>build"]

    style CI fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style B fill:#8b6f47,stroke:#3d2e1f,color:#fffbf5
    style F fill:#8b6f47,stroke:#3d2e1f,color:#fffbf5
    style E fill:#8b6f47,stroke:#3d2e1f,color:#fffbf5
    style D fill:#8b6f47,stroke:#3d2e1f,color:#fffbf5
```

```mermaid
graph TB
    subgraph Backend["Backend -- 105 pytest tests"]
        direction LR
        subgraph Agents["AI Agents (17)"]
            TA["OCR Agent 4"]
            TB["Journal Agent 2"]
            TC["Brief Agent 2"]
            TD["Explanation Agent 3"]
            TE["Transcribe Agent 4"]
            TF["Mistral Utils 8"]
        end
        subgraph Services["Services (12)"]
            SA["Lab Result 3"]
            SB["Journal 2"]
            SC["Visit Brief 2"]
            SD["Consent 5"]
            SE["Audit 3"]
            SF["Auth 10"]
            SG["PDF 4"]
        end
        subgraph API["API Endpoints (22)"]
            AA["Patients 6"]
            AB["Observations 2"]
            AC["Compositions 4"]
            AD["Journal 5"]
            AE["Consents 4"]
            AF["Audit Events 2"]
            AG["Auth Routes 4"]
            AH["Health 1"]
        end
        subgraph Middleware["Middleware (11)"]
            MA["Auth 5"]
            MB["Consent 3"]
            MC["Patient Isolation 3"]
            ME["Rate Limit 2"]
        end
        subgraph Models["Models (10)"]
            MO["FHIR Helpers 10"]
        end
    end

    style Backend fill:#fffbf5,stroke:#8b6f47,color:#3d2e1f
    style Agents fill:#fff3e0,stroke:#d4a574,color:#3d2e1f
    style Services fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style API fill:#e8f5e9,stroke:#6b8f71,color:#3d2e1f
    style Middleware fill:#fce4ec,stroke:#c44d4d,color:#3d2e1f
    style Models fill:#e3f2fd,stroke:#8b6f47,color:#3d2e1f
```

```mermaid
graph TB
    subgraph Frontend["Frontend -- 83 vitest + 19 Playwright"]
        direction LR
        subgraph Unit["Unit Tests (83)"]
            subgraph Pages["Pages (34)"]
                PA["Dashboard 6"]
                PB["Journal 7"]
                PC["Login 4"]
                PD["Onboarding 7"]
                PE["Settings 6"]
                PF["VisitBrief 3"]
                PG["App 1"]
            end
            subgraph Components["Components (22)"]
                CA["Button 8"]
                CB["MicrophoneButton 6"]
                CC["ErrorBoundary 4"]
                CD["ErrorBanner 4"]
                CF["BottomNav 4"]
            end
            subgraph Lib["Libraries (23)"]
                LA["FHIR helpers 14"]
                LB["API client 6"]
                LC["useAsyncData 3"]
            end
        end
        subgraph E2E["E2E Playwright (19)"]
            EA["Dashboard 4"]
            EB["Journal 4"]
            EC["Onboarding 5"]
            ED["Settings 3"]
            EE["Error Handling 3"]
        end
    end

    style Frontend fill:#fffbf5,stroke:#8b6f47,color:#3d2e1f
    style Unit fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style E2E fill:#e8f5e9,stroke:#6b8f71,color:#3d2e1f
    style Pages fill:#fff3e0,stroke:#d4a574,color:#3d2e1f
    style Components fill:#fce4ec,stroke:#c44d4d,color:#3d2e1f
    style Lib fill:#e3f2fd,stroke:#8b6f47,color:#3d2e1f
```

```bash
# Run all quality gates locally
cd backend && ruff check src/ tests/ && mypy src/ --ignore-missing-imports --strict && pytest -v --cov=src --cov-fail-under=80
cd frontend && npm run lint && npm test && npm run build
cd frontend && npm run test:e2e
docker compose build
```

---

## Project Structure

```
entre-deux/
├── docker-compose.yml
├── .github/workflows/
│   ├── ci.yml                     # CI: lint + mypy strict + test + build + E2E
│   └── deploy.yml                 # Cloud Run deploy (manual dispatch)
│
├── backend/
│   ├── Dockerfile                 # Python 3.12, non-root, healthcheck
│   ├── requirements.txt
│   ├── alembic/                   # Database migrations
│   ├── scripts/seed_demo.py       # Sophie Martin demo data seeder
│   └── src/
│       ├── main.py                # FastAPI app + exception handlers
│       ├── config/settings.py     # Pydantic settings from .env
│       ├── agents/                # 5 Mistral AI agents
│       │   ├── ocr_agent.py       #   Image -> LOINC-coded observations
│       │   ├── explanation_agent.py #  Lab values -> French explanation
│       │   ├── journal_agent.py   #   Transcript -> structured + empathy
│       │   ├── brief_agent.py     #   Data -> visit brief sections
│       │   └── transcribe_agent.py #  Audio -> text (Voxtral REST)
│       ├── services/              # 6 business logic orchestrators
│       │   ├── lab_result_service.py
│       │   ├── journal_service.py
│       │   ├── visit_brief_service.py
│       │   ├── pdf_service.py     #   reportlab PDF generation
│       │   ├── consent_service.py
│       │   └── audit_service.py
│       ├── middleware/
│       │   ├── auth.py            # JWT verification + patient isolation
│       │   ├── consent.py         # Consent enforcement (JSON + multipart)
│       │   └── rate_limit.py      # slowapi 5/min AI, 10/min auth
│       ├── models/                # FHIR helpers, constants, Pydantic schemas
│       ├── db/                    # Engine, base, 8 tables, 8 repositories
│       └── api/v1/               # 8 versioned route modules
│
├── frontend/
│   ├── Dockerfile                 # Node 22 build + nginx + envsubst proxy
│   ├── nginx.conf                 # Security headers + gzip + API proxy
│   ├── e2e/                       # 5 Playwright E2E test suites
│   └── src/
│       ├── App.tsx                # Router: 7 pages
│       ├── components/ui/         # 11 reusable UI components
│       │   ├── Button, Card, Badge, Input, Textarea
│       │   ├── PageHeader, LoadingSpinner, EmptyState
│       │   ├── ErrorBanner, ErrorBoundary
│       │   └── MicrophoneButton   # Voice recording UI
│       ├── pages/                 # 7 pages
│       │   ├── LoginPage          # Email/password auth
│       │   ├── OnboardingPage     # Registration + consent
│       │   ├── DashboardPage      # Activity timeline + quick actions
│       │   ├── LabResultsPage     # Grouped trends + range bars
│       │   ├── JournalPage        # Voice/text + AI response
│       │   ├── VisitBriefPage     # Generate + PDF download
│       │   └── SettingsPage       # Consent management + logout
│       └── lib/
│           ├── api.ts             # API client with token refresh
│           ├── fhir.ts            # FHIR type definitions + helpers
│           ├── use-audio-recorder.ts  # MediaRecorder hook
│           ├── use-async-data.ts  # Data fetching hook
│           └── use-patient.ts     # Patient context
│
└── docs/
    ├── PRD.md                     # Product Requirements Document
    ├── ARCHITECTURE.md            # Architecture Decision Records
    └── STRATEGY.md                # Market strategy & positioning
```

---

## Deployment

Self-hosted via Docker Compose (see [Quick Start](#quick-start-docker)). Originally deployed to **Google Cloud Run** + **Cloud SQL** in `europe-west1` (Paris); production stack was retired to keep this open as a self-hostable reference.

The repo includes a `.github/workflows/deploy.yml` workflow that redeploys to Cloud Run on `workflow_dispatch` if you wire up a fresh GCP project and the `GCP_PROJECT_ID` / `GCP_SA_KEY` secrets.

```bash
# Local
docker compose up --build

# Re-deploy to Cloud Run (after creating a new GCP project)
gcloud run deploy entre-deux-api --source=./backend --region=europe-west1
gcloud run deploy entre-deux-web --source=./frontend --region=europe-west1
```

---

## Regulatory Design

```mermaid
graph TB
    subgraph Compliance["Compliance Architecture"]
        direction TB
        GDPR["GDPR<br/>Consent-first data processing"]
        HDS["HDS<br/>Health Data Hosting ready"]
        CE["CE Marking<br/>Medical device pathway"]
        FHIR["FHIR R5<br/>Interoperability standard"]
    end

    subgraph Implementation["How It's Built"]
        C["FHIR Consent<br/>Explicit opt-in per scope"]
        A["FHIR AuditEvent<br/>Every AI call logged"]
        L["LOINC Coding<br/>Standardized lab values"]
        J["JSONB Storage<br/>Full FHIR resources preserved"]
        JWT["JWT Auth<br/>Patient data isolation"]
        RL["Rate Limiting<br/>5 req/min per user"]
    end

    GDPR --> C
    GDPR --> A
    GDPR --> JWT
    HDS --> J
    CE --> A
    CE --> RL
    FHIR --> L
    FHIR --> J

    style Compliance fill:#f5ede3,stroke:#8b6f47,color:#3d2e1f
    style Implementation fill:#e8f5e9,stroke:#6b8f71,color:#3d2e1f
```

---

## Business Model

| Dimension   | Detail                                                                     |
| ----------- | -------------------------------------------------------------------------- |
| **Market**  | French B2B2C healthcare (diabetes-first)                                   |
| **Buyers**  | Healthcare insurers (mutuelles), hospital groups, diabetes care networks   |
| **Revenue** | Per-patient SaaS licensing to enterprise buyers                            |
| **TAM**     | 4M+ diabetic patients in France, 11M informal caregivers                   |
| **Moat**    | FHIR-native data model + regulatory compliance + Mistral AI (sovereign AI) |

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">

Built with [Mistral AI](https://mistral.ai) · [FHIR R5](https://hl7.org/fhir/R5/) · [FastAPI](https://fastapi.tiangolo.com) · [React](https://react.dev)

</div>
