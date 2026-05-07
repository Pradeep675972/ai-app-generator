# ⚡ Quick Start Guide

Get the AI App Generator running in 5 minutes!

## 🎯 Quick Setup

### Step 1: Install & Setup (2 min)
```bash
# Clone and navigate
git clone <repo-url>
cd ai-app-generator

# Backend setup
cd backend
npm install

# Frontend setup (new terminal)
cd frontend
npm install
```

### Step 2: Start Backend (30 sec)
```bash
cd backend
npm run dev
# ✓ Server running on http://localhost:3001
```

### Step 3: Start Frontend (30 sec)
```bash
# New terminal
cd frontend
npm run dev
# ✓ App running on http://localhost:5174
```

### Step 4: Try It Out! (1 min)
Open http://localhost:5174 and enter a prompt:

```
Build a customer relationship management system with user login, 
contact management, and role-based access for different user types
```

Click "Generate App Config" and watch it build your architecture!

## 💡 Example Prompts

### Simple App
```
Build a todo list app with user authentication and task management
```

### Medium Complexity
```
Create a blog platform with user posts, comments, categories, 
and admin dashboard for content moderation
```

### Complex App
```
Build a marketplace where vendors can sell products, customers can 
purchase with payment processing, and admins can manage all activities 
with comprehensive analytics and notifications
```

## 📊 Understanding the Output

### Tab 1: Intent Extraction
Shows what the system understood from your prompt:
- App Type (CRM, E-Commerce, Social, etc.)
- Features detected
- Entities identified
- Complexity level

### Tab 2: System Design
The architectural plan:
- Pages needed
- API endpoints
- Database entities
- Authentication setup

### Tab 3: Schemas
The complete technical specification:
- **UI Schema**: User interface structure
- **API Schema**: Backend endpoints
- **DB Schema**: Database tables
- **Auth Schema**: Security setup

### Tab 4: Validation
Quality checks:
- ✓ Checks for consistency
- ✓ Validates relationships
- ✓ Detects missing components
- 🔧 Shows repairs if needed

### Tab 5: Execution
Readiness for implementation:
- Executability status
- Readiness score (0-100%)
- Suggestions for improvements

## 🧪 Testing

### Run All Tests
```bash
cd backend
npm test
# Runs 20 test cases and generates metrics
```

### Manual Test
```bash
curl -X POST http://localhost:3001/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Build a simple CRM"}'
```

## 🔧 Common Issues & Solutions

### "Can't connect to backend"
```bash
# Make sure backend is running
cd backend
npm run dev
# Then try frontend again
```

### Port already in use
```bash
# On macOS/Linux, find and kill process
lsof -i :3001
kill -9 <PID>
```

### Dependencies issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📁 Project Structure at a Glance

```
ai-app-generator/
├── backend/
│   ├── server.js                 # Main server
│   ├── pipeline/
│   │   ├── intentExtractor.js    # Understand prompt
│   │   ├── systemDesigner.js     # Design architecture
│   │   ├── schemaGenerator.js    # Generate specs
│   │   ├── validator.js          # Check quality
│   │   └── repairEngine.js       # Fix issues
│   ├── utils/
│   │   ├── executionSimulator.js # Verify executable
│   │   └── evaluator.js          # Track metrics
│   └── tests/
│       ├── testDataset.js        # 20 test cases
│       └── testRunner.js         # Run tests
│
└── frontend/
    ├── src/
    │   ├── App.jsx               # Main UI
    │   └── App.css               # Styling
    └── vite.config.js            # Build config
```

## 🚀 Next Steps

1. **Try different prompts** - Test with your own app ideas
2. **Review generated schemas** - Understand the structure
3. **Run the test suite** - See how it handles edge cases
4. **Deploy** - Check DEPLOYMENT.md for production setup
5. **Explore architecture** - Read ARCHITECTURE.md for deep dive

## 📚 Learning Path

**Beginner:**
1. Run the app with default prompts
2. Observe the generated schemas
3. Try edge case prompts ("Build an app" - vague)

**Intermediate:**
1. Read the pipeline stages
2. Understand the 6-stage process
3. Try complex prompts

**Advanced:**
1. Review source code
2. Understand validation logic
3. Study repair engine
4. Extend with custom logic

## 🔗 Useful Links

- [Full README](README.md) - Complete documentation
- [Architecture Guide](ARCHITECTURE.md) - System design details
- [Deployment Guide](DEPLOYMENT.md) - Production setup
- [API Reference](API.md) - Endpoint documentation

## 💬 Tips & Tricks

### Make Specific Prompts
✅ Good: "Build a CRM with contacts, tasks, and role-based access"
❌ Vague: "Build an app"

### Include Key Features
✅ Mention: Authentication, payments, notifications, etc.
❌ Skip: Obvious details already implied

### Specify User Roles
✅ Say: "Admin and User roles"
❌ Skip: Let system decide

### Include Scale Expectations
✅ Say: "Multi-tenant SaaS platform"
❌ Skip: Let system guess

## 🎓 What You're Learning

This system demonstrates:
- ✅ Multi-stage pipeline architecture
- ✅ Pattern-based NLP
- ✅ Validation and repair logic
- ✅ Schema generation
- ✅ Full-stack development
- ✅ React + Express integration

## 📞 Need Help?

1. Check the [README](README.md) for detailed info
2. Review [ARCHITECTURE.md](ARCHITECTURE.md) for deep dive
3. Look at example prompts above
4. Try the test suite to see various cases

---

**Happy generating! Start with a simple prompt and build up from there.** 🚀
