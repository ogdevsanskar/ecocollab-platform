# 🚀 Quick Start Guide - EcoCollab

## 📋 Overview

Your EcoCollab project is now configured with a working AI assistant using OpenRouter API and enhanced fallback system. Here's how to get it running quickly.

## ⚡ Super Quick Setup (Windows)

### Option 1: Automated Setup (Recommended)

```powershell
# Run the setup script
.\setup-project.bat
```

This will:

- ✅ Check Node.js and npm
- ✅ Set up environment files
- ✅ Install all dependencies
- ✅ Test the AI assistant
- ✅ Create startup scripts

### Option 2: Manual Setup

```powershell
# 1. Setup environment files
copy backend\.env.example backend\.env
copy frontend\.env.local.example .env.local

# 2. Install dependencies
cd backend
npm install
cd ..
npm install

# 3. Test AI assistant
node test-ai-assistant.js
```

## 🏃‍♂️ Running the Application

### Easy Way (After setup)

```powershell
# Double-click this file or run:
.\start-all.bat
```

This opens both backend and frontend in separate windows.

### Manual Way

```powershell
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend (new terminal)
npm run dev
```

## 🌐 Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:10000
- **Health Check**: http://localhost:10000/health

## 🤖 Using the AI Assistant

1. **Find the AI Button**: Look for a floating button in the bottom-right corner
2. **Click to Expand**: Opens the chat interface
3. **Start Chatting**: Type questions about climate, projects, funding, etc.

### Try These Examples:

```
"Show me the dashboard"
"What climate projects need funding?"
"How's the environmental data looking?"
"Tell me about ocean health metrics"
"What's the current global temperature?"
```

## ✅ What's Working

### AI Assistant Features:

- 🤖 **OpenRouter API**: Using Google Gemma-2-9B-IT model
- 🛟 **Smart Fallbacks**: Works even if API fails
- 💬 **Context Aware**: Remembers conversation history
- 🎯 **Climate Focused**: Specialized environmental responses

### Other APIs:

- 🌤️ **Weather Data**: OpenWeather API
- 🗺️ **Maps**: Mapbox API for geocoding and satellite imagery
- 📊 **Mock Data**: Environmental monitoring, project data, alerts

## 🔧 Troubleshooting

### AI Not Responding?

```powershell
# Test the AI
node test-ai-assistant.js

# Check if backend is running
# Should see: "Climate Platform Backend running on port 10000"
```

### Port Already in Use?

```powershell
# Kill processes on ports
npx kill-port 3000   # Frontend
npx kill-port 10000  # Backend
```

### Environment Issues?

1. Make sure `.env` files exist in the right locations
2. Restart both servers after changing environment files
3. Check that API keys are correctly set

## 📁 Important Files

### Configuration:

- `backend/.env` - Backend environment variables
- `.env.local` - Frontend environment variables
- `backend/src/config/working-api-config.ts` - API configuration

### AI Assistant:

- `components/ai-voice-assistant.tsx` - UI component
- `backend/src/routes/ai-chat.ts` - API endpoint
- `backend/src/services/working-api-services.ts` - AI service logic

### Testing:

- `test-ai-assistant.js` - AI assistant test script

## 🎯 Key Features to Explore

1. **Dashboard**: Real-time climate metrics and alerts
2. **Projects**: Browse and fund climate initiatives
3. **Maps**: Interactive environmental monitoring
4. **Data Hub**: Satellite imagery and sensor data
5. **Community**: Connect with climate activists
6. **AI Assistant**: Get help with platform navigation and climate insights

## 📞 Need Help?

### Common Issues:

1. **"Cannot find module"**: Run `npm install` in both root and backend directories
2. **"Port in use"**: Use `npx kill-port [port-number]` to free up ports
3. **"AI not responding"**: Check `test-ai-assistant.js` output for API status
4. **"CORS errors"**: Make sure backend is running on port 10000

### Debug Commands:

```powershell
# Check Node/npm versions
node --version
npm --version

# Test individual components
node test-ai-assistant.js                    # Test AI
curl http://localhost:10000/health           # Test backend
```

## 🎉 You're Ready!

Your EcoCollab platform is configured with:

- ✅ Working AI Assistant (OpenRouter + Fallbacks)
- ✅ Environmental data APIs
- ✅ Interactive maps and satellite imagery
- ✅ Blockchain funding simulation
- ✅ Community features

**Start exploring and building the future of climate technology!** 🌱

---

_For detailed documentation, see README-USAGE.md_
