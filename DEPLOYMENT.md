# 🚀 Deployment Guide

This guide provides step-by-step instructions for deploying the AI App Generator to production environments.

## 📦 Local Development Setup

### Prerequisites
- Node.js v18+
- npm or yarn
- Git

### Installation

```bash
# Clone repository
git clone <repo-url>
cd ai-app-generator

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running Locally

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Frontend runs on http://localhost:5174
```

Open http://localhost:5174 in your browser.

## 🧪 Testing

### Run Test Suite
```bash
cd backend
npm test
# Executes all 20 test cases and generates reports
```

### Manual Testing
```bash
curl -X POST http://localhost:3001/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Build a simple CRM system with user authentication"
  }'
```

## ☁️ Deploy to Vercel (Recommended)

### Frontend Deployment

1. **Push to GitHub**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Connect to Vercel**
- Go to https://vercel.com/new
- Import your repository
- Framework: Vite
- Root Directory: frontend
- Environment: Node.js 18

3. **Deploy**
- Click Deploy
- Your frontend is live at `https://your-app.vercel.app`

### Backend Deployment (Railway or Heroku)

#### Option A: Railway

1. **Sign up at https://railway.app**

2. **Connect GitHub repository**
- Select your repo
- Select backend folder

3. **Environment Variables**
- PORT: 3001
- NODE_ENV: production

4. **Deploy**
- Railway auto-deploys on git push
- Get your backend URL

#### Option B: Heroku

1. **Install Heroku CLI**
```bash
brew tap heroku/brew && brew install heroku
heroku login
```

2. **Create Heroku app**
```bash
cd backend
heroku create your-app-name
```

3. **Deploy**
```bash
git push heroku main
```

4. **Get URL**
```bash
heroku open
```

### Update Frontend to Use Production Backend

Update `frontend/src/App.jsx`:
```javascript
const BACKEND_URL = "https://your-backend.app";
```

Or use environment variables with `.env`:
```
VITE_BACKEND_URL=https://your-backend.app
```

Then update App.jsx:
```javascript
const response = await fetch(
  `${import.meta.env.VITE_BACKEND_URL}/generate`,
  ...
);
```

## 🐳 Docker Deployment

### Build Docker Images

**Backend Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY backend/package*.json ./

RUN npm install --only=production

COPY backend/ .

EXPOSE 3001

CMD ["node", "server.js"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY frontend/package*.json ./

RUN npm install

COPY frontend/ .

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  backend:
    build:
      context: .
      dockerfile: backend.Dockerfile
    ports:
      - "3001:3001"
    environment:
      NODE_ENV: production

  frontend:
    build:
      context: .
      dockerfile: frontend.Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend
```

**Deploy:**
```bash
docker-compose up
```

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=3001
NODE_ENV=production
```

### Frontend (.env)
```env
VITE_BACKEND_URL=https://your-backend-url.app
```

## 📊 Monitoring

### Backend Logs (Railway/Heroku)
```bash
# Railway
railway logs

# Heroku
heroku logs --tail
```

### Performance Metrics
- Access `/health` endpoint
- Monitor test results: `npm test`
- Check error logs regularly

## 🔒 Security Checklist

- [ ] Environment variables set correctly
- [ ] CORS configured for production domain
- [ ] Rate limiting enabled
- [ ] Input validation active
- [ ] Error messages don't expose sensitive info
- [ ] Dependencies up to date
- [ ] HTTPS enforced
- [ ] Database credentials secured

## 📈 Scaling

### Load Balancing
- Use Vercel/Railway's built-in load balancing
- Or deploy multiple instances behind Nginx/HAProxy

### Database (if added)
- Use managed databases (PlanetScale, MongoDB Atlas)
- Enable connection pooling
- Set up backups

### Caching
- Add Redis for caching responses
- Cache validation results
- Cache generated schemas

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd backend && npm install && npm test
      - run: cd frontend && npm install && npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: git push heroku main
```

## 📱 Mobile Deployment

### React Native Version
```bash
npx create-react-native-app ai-app-generator-mobile
cd ai-app-generator-mobile
npm install axios
# Use same App.jsx logic
```

### Deploy to App Store/Play Store
- Follow React Native deployment guides
- Use Expo for easier deployment

## 🚨 Troubleshooting

### CORS Issues
```javascript
// Update backend CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "https://your-frontend.app");
  // ... other headers
});
```

### Port Already in Use
```bash
# Find process on port 3001
lsof -i :3001

# Kill process
kill -9 <PID>
```

### Build Failures
```bash
# Clear cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📞 Support

For deployment issues:
1. Check logs: `npm test` locally first
2. Review environment variables
3. Verify backend is running
4. Check CORS configuration
5. Review GitHub issues/discussions

---

**Ready to deploy? Follow the Vercel + Railway path for fastest setup!**
