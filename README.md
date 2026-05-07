# 🤖 AI App Generator

A sophisticated multi-stage pipeline that transforms natural language prompts into complete, executable app configurations. This system leverages a compiler-like architecture with validation, repair, and execution simulation.

## 🎯 Overview

The AI App Generator implements a 6-stage pipeline to convert user descriptions into full application schemas:

```
Natural Language Prompt
    ↓
[1] Intent Extraction (Parse requirements)
    ↓
[2] System Design (Architecture planning)
    ↓
[3] Schema Generation (Create UI/API/DB schemas)
    ↓
[4] Validation (Check consistency)
    ↓
[5] Repair Engine (Fix validation errors)
    ↓
[6] Execution Simulation (Verify executability)
    ↓
Complete App Configuration (JSON)
```

## 📋 Features

### Multi-Stage Pipeline
- **Intent Extraction**: Parses natural language to identify app type, features, entities, and requirements
- **System Design**: Generates application architecture with pages, APIs, entities, and workflows
- **Schema Generation**: Creates four comprehensive schemas:
  - **UI Schema**: Pages, components, navigation, theme
  - **API Schema**: RESTful endpoints with validation and rate limiting
  - **Database Schema**: Tables, fields, relationships, constraints
  - **Auth Schema**: Authentication, authorization, roles, permissions

- **Validation**: Cross-layer consistency checking:
  - Structure validation (required fields, types)
  - Reference validation (auth enabled ↔ users table)
  - Duplicate detection
  - Completeness checks

- **Repair Engine**: Intelligent error fixing:
  - Auto-creates missing tables
  - Adds missing authentication endpoints
  - Fixes relationship references
  - Removes duplicates
  - Adds required fields

- **Execution Simulation**: Validates that generated schemas are:
  - Structurally sound
  - Internally consistent
  - Ready for code generation

### Test Dataset
- **10 Real Products**: CRM, E-Commerce, Social, Productivity, Analytics, SaaS, Healthcare, Education, Marketplace, Booking
- **10 Edge Cases**: Vague, conflicting, incomplete, contradictory, technical jargon, empty, too long, impossible requirements, vague security, ambiguous scope
- **Evaluation Framework**: Tracks success rate, latency, retries, failure types, readiness score

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo>
cd ai-app-generator
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

### Running the Application

1. **Start the backend server**
```bash
cd backend
npm run dev
# Server runs on http://localhost:3001
```

2. **Start the frontend (in another terminal)**
```bash
cd frontend
npm run dev
# Frontend runs on http://localhost:5174
```

3. **Open your browser**
Navigate to `http://localhost:5174`

## 📊 Pipeline Details

### Stage 1: Intent Extraction
Analyzes the natural language prompt to extract structured requirements:

```javascript
{
  appType: "crm",           // crm, ecommerce, social, productivity, analytics, saas
  features: [...],          // authentication, dashboard, payments, notifications, etc.
  entities: [...],          // Business entities (Contacts, Products, Orders, etc.)
  requirements: {
    hasAuth: true,
    hasPayments: false,
    hasRoles: true,
    hasNotifications: true,
    needsSearch: true,
    needsAnalytics: false,
    multiTenant: false
  },
  complexity: "high"        // low, medium, high
}
```

### Stage 2: System Design
Generates architectural components based on extracted intent:

```javascript
{
  appName: "CRM System",
  appType: "crm",
  pages: [...],             // App-specific pages
  apis: [...],              // Endpoint definitions
  entities: [...],          // Data models
  auth: {...},              // Auth configuration
  workflows: [...]          // User flows
}
```

### Stage 3: Schema Generation
Creates four detailed schemas for implementation:

**UI Schema:**
- Pages with components (forms, tables, dashboards)
- Theme configuration
- Navigation structure
- Layout definitions

**API Schema:**
- RESTful endpoints (GET, POST, PUT, DELETE)
- Request/response schemas
- Authentication requirements
- Rate limiting

**Database Schema:**
- Tables with fields and types
- Primary keys
- Foreign keys and relationships
- Indexes
- Constraints

**Auth Schema:**
- Authentication method (JWT, OAuth, Session)
- User roles and permissions
- MFA configuration
- Session timeout

### Stage 4: Validation
Checks for errors and inconsistencies:

```javascript
{
  success: true,
  errors: [],               // Blocking issues
  warnings: [],             // Non-blocking issues
  isValid: true,
  validatedAt: "2024-01-15T10:30:00Z"
}
```

**Validation Types:**
- ✓ Structure validation (all required fields present)
- ✓ Reference validation (foreign keys exist)
- ✓ Duplicate detection (no duplicate tables/endpoints)
- ✓ Cross-layer consistency (auth enabled ↔ users table)

### Stage 5: Repair Engine
Automatically fixes validation errors:

```javascript
{
  success: true,
  repaired: true,
  fixedErrors: 5,
  fixedWarnings: 2,
  schemas: {...},           // Repaired schemas
  repairedAt: "2024-01-15T10:30:01Z"
}
```

**Repair Strategies:**
- Add missing authentication endpoints
- Create missing database tables
- Fix foreign key references
- Remove duplicate entities
- Add required fields with defaults

### Stage 6: Execution Simulation
Validates schemas are ready for code generation:

```javascript
{
  simulationSuccess: true,
  executionLog: [...],
  errors: [],
  warnings: [],
  executableStatus: {
    isExecutable: true,
    readiness: 94,          // 0-100 score
    suggestions: [...]
  },
  timestamp: "2024-01-15T10:30:02Z"
}
```

## 🏗️ Architecture

### Backend Structure
```
backend/
├── server.js              # Main Express server & pipeline orchestrator
├── package.json
├── pipeline/
│   ├── intentExtractor.js     # Stage 1: NLP parsing
│   ├── systemDesigner.js      # Stage 2: Architecture design
│   ├── schemaGenerator.js     # Stage 3: Schema creation
│   ├── validator.js           # Stage 4: Validation
│   └── repairEngine.js        # Stage 5: Error repair
├── utils/
│   ├── executionSimulator.js  # Stage 6: Execution simulation
│   └── evaluator.js           # Test metrics & evaluation
└── tests/
    └── testDataset.js         # 20 comprehensive test cases
```

### Frontend Structure
```
frontend/
├── src/
│   ├── App.jsx            # Main component with tabbed interface
│   ├── App.css            # Responsive styling
│   ├── main.jsx           # Entry point
│   ├── index.css          # Global styles
│   └── assets/            # Images, logos
├── package.json
├── vite.config.js
└── index.html
```

## 🔌 API Endpoints

### Generate App Configuration
**POST** `/generate`

**Request:**
```json
{
  "prompt": "Build a CRM system with user authentication and contact management"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "intent": {...},
    "design": {...},
    "schemas": {...},
    "validation": {...},
    "repair": {...},
    "execution": {...},
    "pipelineMetrics": {...}
  }
}
```

### Health Check
**GET** `/health`

Returns: `{ "status": "ok" }`

## 📈 Test Dataset & Evaluation

### Real Products (10 Test Cases)
1. **CRM System** - Customer relationship management
2. **E-Commerce Store** - Online shopping platform
3. **Social Network** - User connections and posts
4. **Productivity App** - Task management
5. **Analytics Dashboard** - Data visualization
6. **SaaS Platform** - Software-as-a-Service
7. **Healthcare Portal** - Patient management
8. **Education Platform** - Course delivery
9. **Marketplace** - Multi-vendor ecommerce
10. **Booking System** - Appointment scheduling

### Edge Cases (10 Test Cases)
- Vague prompts ("Build an app")
- Conflicting requirements
- Incomplete specifications
- Contradictory requirements
- Technical jargon overload
- Empty input
- Extremely long prompts
- Impossible requirements
- Vague security requests
- Ambiguous scope

### Metrics Tracked
- **Success Rate**: % of successful generations
- **Latency**: Processing time per request (ms)
- **Repairs**: How many tests needed repair
- **Readiness**: Schema execution readiness (0-100)
- **Error Categories**: Types and frequency of failures

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the backend directory:

```env
PORT=3001
NODE_ENV=development
```

### Vite Configuration
Frontend uses Vite for fast development. Config in `vite.config.js`:
- Dev server port: 5174
- Build output: dist/

## 🧪 Running Tests

1. **Backend tests**
```bash
cd backend
npm test
```

2. **Manual testing with curl**
```bash
curl -X POST http://localhost:3001/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Build a simple social network with user profiles and posts"
  }'
```

## 📝 Example Usage

### Input Prompt
```
Build a CRM system where salespeople can manage customer contacts, 
track interactions, set reminders for follow-ups, and generate sales reports. 
Users should have different roles (Admin, Manager, Sales). 
The system needs real-time notifications for new leads.
```

### Output Components

**1. Intent Extraction**
- App Type: CRM
- Features: Authentication, Notifications, Dashboard
- Entities: Contacts, Interactions, Reminders, SalesReports
- Complexity: High
- Requirements: Roles, Notifications, Analytics

**2. System Design**
- Pages: Login, Dashboard, Contacts, Interactions, Reports, Profile
- APIs: CRUD for contacts, interaction logging, reminder management
- Entities: User, Contact, Interaction, Reminder, Report, Role
- Auth: JWT with role-based access

**3. Schemas Generated**
- UI: Contact list, interaction timeline, report dashboard
- API: GET/POST /contacts, /interactions, /reminders, /reports
- DB: users, contacts, interactions, reminders, reports, audit_logs
- Auth: roles (admin, manager, sales), permissions per role

**4. Validation**
- ✓ All tables referenced in APIs exist
- ✓ Auth enabled with users table present
- ✓ Roles properly configured
- ✓ No duplicate endpoints

**5. Repair (if needed)**
- Added missing notification endpoints
- Created audit_logs table for compliance
- Fixed role permissions

**6. Execution Simulation**
- ✓ Schema is executable
- Readiness: 96%
- Suggestions: Consider adding rate limiting to reporting endpoints

## 🔍 Troubleshooting

### CORS Issues
If frontend can't connect to backend, ensure:
- Backend running on `http://localhost:3001`
- Frontend configured to fetch from same port
- CORS headers properly set in Express

### Port Conflicts
If ports are already in use:
- Backend: Change PORT in `.env` or server.js
- Frontend: Vite will automatically use next available port

### Node Modules Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Technical Details

### Pattern-Based NLP
Current implementation uses regex-based keyword matching:
- 10+ keyword categories for app type detection
- Feature extraction via pattern matching
- Complexity calculation based on prompt length and features
- Extensible for ML/LLM integration

### Modular Pipeline
Each stage is independent and can be:
- Called independently
- Extended with new logic
- Tested in isolation
- Replaced with alternative implementations

### Validation Strategy
- Early exit on critical errors
- Accumulation of non-blocking warnings
- Cross-layer consistency checks
- Specific error messages for debugging

### Repair Logic
Intelligent, not brute-force:
- Specific fixes per error type
- Preserves existing valid configuration
- Follows naming conventions
- Maintains schema integrity

## 🚀 Future Enhancements

- [ ] OpenAI/Claude API integration for better NLP
- [ ] Code generation from schemas
- [ ] Database migration generation
- [ ] Frontend component code generation
- [ ] Backend API implementation templates
- [ ] Docker containerization
- [ ] Kubernetes deployment config
- [ ] Performance benchmarking
- [ ] Analytics for usage patterns
- [ ] Custom validation rules
- [ ] Schema versioning
- [ ] Rollback capabilities

## 📄 License

This project is part of the AI Platform Engineer assessment.

## 👤 Author

Built as a demonstration of a production-grade multi-stage compilation pipeline for AI-powered app generation.

---

**Ready to generate your next app? Start with a clear description of what you want to build!**
