# 🏗️ Architecture & Design

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     AI App Generator System                      │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                         │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  App.jsx                                                │    │
│  │  - Tab-based UI (Intent, Design, Schemas, etc.)        │    │
│  │  - Fetch to backend /generate endpoint                 │    │
│  │  - Display JSON results with pretty printing           │    │
│  │  - Show execution readiness status                     │    │
│  └─────────────────────────────────────────────────────────┘    │
│  Running on: http://localhost:5174                              │
└──────────────────────────────────────────────────────────────────┘
                              │
                    HTTP POST /generate
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│                    Backend (Express Server)                      │
│                      server.js:3001                              │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Multi-Stage Pipeline Orchestrator                       │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────┐             │  │
│  │  │ Stage 1: Intent Extraction             │             │  │
│  │  │ (intentExtractor.js)                   │             │  │
│  │  │ - Detect app type (CRM, E-com, etc.)   │             │  │
│  │  │ - Extract features                     │             │  │
│  │  │ - Parse entities                       │             │  │
│  │  │ - Calculate complexity                 │             │  │
│  │  └────────────────────────────────────────┘             │  │
│  │                    │                                     │  │
│  │                    ▼                                     │  │
│  │  ┌────────────────────────────────────────┐             │  │
│  │  │ Stage 2: System Design                 │             │  │
│  │  │ (systemDesigner.js)                    │             │  │
│  │  │ - Design pages                         │             │  │
│  │  │ - Design APIs                          │             │  │
│  │  │ - Design entities                      │             │  │
│  │  │ - Configure auth                       │             │  │
│  │  │ - Define workflows                     │             │  │
│  │  └────────────────────────────────────────┘             │  │
│  │                    │                                     │  │
│  │                    ▼                                     │  │
│  │  ┌────────────────────────────────────────┐             │  │
│  │  │ Stage 3: Schema Generation             │             │  │
│  │  │ (schemaGenerator.js)                   │             │  │
│  │  │ - UI Schema (pages, components)        │             │  │
│  │  │ - API Schema (endpoints)               │             │  │
│  │  │ - DB Schema (tables, relationships)    │             │  │
│  │  │ - Auth Schema (roles, permissions)     │             │  │
│  │  └────────────────────────────────────────┘             │  │
│  │                    │                                     │  │
│  │                    ▼                                     │  │
│  │  ┌────────────────────────────────────────┐             │  │
│  │  │ Stage 4: Validation                    │             │  │
│  │  │ (validator.js)                         │             │  │
│  │  │ - Structure validation                 │             │  │
│  │  │ - Reference validation                 │             │  │
│  │  │ - Cross-layer consistency              │             │  │
│  │  │ - Generate error list                  │             │  │
│  │  └────────────────────────────────────────┘             │  │
│  │                    │                                     │  │
│  │        ┌───────────┴───────────┐                         │  │
│  │        │ Errors Found?         │                         │  │
│  │    Yes │                       │ No                      │  │
│  │        ▼                       │                         │  │
│  │  ┌────────────────────────────┐│                         │  │
│  │  │ Stage 5: Repair Engine     ││                         │  │
│  │  │ (repairEngine.js)          ││                         │  │
│  │  │ - Fix missing tables       ││                         │  │
│  │  │ - Add auth endpoints       ││                         │  │
│  │  │ - Repair relationships     ││                         │  │
│  │  │ - Remove duplicates        ││                         │  │
│  │  └────────────────────────────┘│                         │  │
│  │                    │            │                        │  │
│  │                    │────────────┘                         │  │
│  │                    │                                      │  │
│  │                    ▼                                      │  │
│  │  ┌────────────────────────────────────────┐              │  │
│  │  │ Stage 6: Execution Simulation          │              │  │
│  │  │ (executionSimulator.js)                │              │  │
│  │  │ - Validate schema structure            │              │  │
│  │  │ - Simulate API endpoints               │              │  │
│  │  │ - Simulate database operations         │              │  │
│  │  │ - Simulate UI rendering                │              │  │
│  │  │ - Validate auth flows                  │              │  │
│  │  │ - Calculate readiness score            │              │  │
│  │  └────────────────────────────────────────┘              │  │
│  │                    │                                      │  │
│  └────────────────────┼──────────────────────────────────────┘  │
│                       │                                         │
│                       ▼                                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Response Generation                                    │  │
│  │  - Combine all stage outputs                            │  │
│  │  - Calculate pipeline metrics                           │  │
│  │  - Return comprehensive JSON                            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
                              │
                   JSON Response with:
        - Intent Data
        - Design Data
        - Schemas (UI, API, DB, Auth)
        - Validation Results
        - Repair Results
        - Execution Status
        - Pipeline Metrics
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│                    Frontend Display                              │
│                                                                  │
│  Tabs showing:                                                   │
│  1️⃣  Intent Extraction Results                                  │
│  2️⃣  System Design Details                                      │
│  3️⃣  Generated Schemas (UI/API/DB/Auth)                         │
│  4️⃣  Validation & Repair Results                                │
│  5️⃣  Execution Simulation Status                                │
│                                                                  │
│  Execution Summary:                                              │
│  - ✓ Executable or ⚠ Needs Review                               │
│  - Readiness Score (0-100%)                                      │
│  - Number of Issues Found                                        │
└──────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Intent Extraction Flow
```
Prompt: "Build a CRM with authentication, contacts, and dashboard"
  │
  ├─► detectAppType() → "crm"
  ├─► extractFeatures() → ["authentication", "dashboard"]
  ├─► extractEntities() → ["contacts", "users"]
  ├─► extractRequirements() → {hasAuth: true, hasRoles: true, ...}
  ├─► calculateComplexity() → "high"
  │
  ▼
Intent Object:
{
  appType: "crm",
  features: ["authentication", "dashboard"],
  entities: ["contacts", "users"],
  requirements: {...},
  complexity: "high"
}
```

### Schema Generation Flow
```
Design Data
  │
  ├─► generateUISchema()
  │   └─► Pages (Login, Dashboard, Contacts)
  │   └─► Components (Form, Table, Grid)
  │   └─► Navigation & Theme
  │
  ├─► generateAPISchema()
  │   └─► Endpoints (GET /contacts, POST /contacts, etc.)
  │   └─► Request/Response schemas
  │   └─► Authentication decorators
  │
  ├─► generateDBSchema()
  │   └─► Tables (users, contacts, interactions)
  │   └─► Fields & Types
  │   └─► Relationships & Keys
  │
  └─► generateAuthSchema()
      └─► Roles (admin, user)
      └─► Permissions
      └─► JWT Config
```

## Validation Strategy

```
Schemas Input
  │
  ├─► validateUISchema()
  │   └─► Check pages exist
  │   └─► Check components valid
  │   └─► Check auth requirements
  │
  ├─► validateAPISchema()
  │   └─► Check endpoints exist
  │   └─► Check methods valid
  │   └─► Check responses defined
  │
  ├─► validateDBSchema()
  │   └─► Check tables have PK
  │   └─► Check field types valid
  │   └─► Check FK references exist
  │
  ├─► validateConsistency()
  │   └─► If auth enabled → users table exists
  │   └─► If users table → auth configured
  │   └─► If APIs reference tables → tables exist
  │
  ▼
Validation Result:
{
  success: true/false,
  errors: [...],        // Must fix
  warnings: [...],      // Should fix
  isValid: true/false
}
```

## Repair Logic

```
Validation Errors
  │
  ├─► Missing users table
  │   └─► Create users table with auth fields
  │
  ├─► Missing auth endpoints
  │   └─► Add /auth/login, /auth/logout
  │
  ├─► Duplicate endpoints
  │   └─► Remove duplicates, keep first
  │
  ├─► Invalid FK references
  │   └─► Create referenced table or fix reference
  │
  └─► Missing primary keys
      └─► Add id field as primary key
```

## Execution Simulation

```
Schemas → Simulator
  │
  ├─► simulateAPIs()
  │   └─► Check all endpoints have method/path
  │   └─► Check responses defined
  │   └─► Check path parameters valid
  │
  ├─► simulateDatabase()
  │   └─► Check tables have fields
  │   └─► Check primary keys exist
  │   └─► Check FK references valid
  │
  ├─► simulateUI()
  │   └─► Check pages have components
  │   └─► Check auth requirements matched
  │
  ├─► simulateAuthFlows()
  │   └─► Check login endpoints exist
  │   └─► Check users table exists
  │   └─► Check roles configured
  │
  └─► calculateReadiness()
      └─► 0-100 score based on completeness
      └─► Penalty for errors
      └─► Bonus for comprehensive schemas
```

## Error Recovery

```
Error in Stage N
  │
  ├─► If Stage 4 (Validation) detects errors
  │   └─► Proceed to Stage 5 (Repair)
  │   └─► Repair attempts to fix
  │
  ├─► If Stage 5 (Repair) succeeds
  │   └─► Use repaired schemas for Stage 6
  │   └─► Report repairs made
  │
  ├─► If Stage 5 (Repair) fails
  │   └─► Return repaired schemas (partial)
  │   └─► Report unfixable errors
  │   └─► Suggest manual interventions
  │
  └─► If other stages fail
      └─► Return error immediately
      └─► Log detailed error message
      └─► Return HTTP 500
```

## Testing Strategy

```
Test Dataset (20 cases)
  │
  ├─► Real Products (10)
  │   ├─ CRM
  │   ├─ E-Commerce
  │   ├─ Social
  │   ├─ Productivity
  │   ├─ Analytics
  │   ├─ SaaS
  │   ├─ Healthcare
  │   ├─ Education
  │   ├─ Marketplace
  │   └─ Booking
  │
  └─► Edge Cases (10)
      ├─ Vague prompts
      ├─ Conflicting requirements
      ├─ Incomplete specifications
      ├─ Contradictory requirements
      ├─ Technical jargon
      ├─ Empty input
      ├─ Very long prompts
      ├─ Impossible requirements
      ├─ Vague security
      └─ Ambiguous scope
```

---

**This architecture ensures reliable, deterministic app generation with built-in validation and repair capabilities.**
