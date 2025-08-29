# 🌍 EcoCollab - Climate Action Platform

A comprehensive Web3-powered climate platform that combines environmental monitoring, AI-assisted insights, project funding, and community collaboration to accelerate climate action.

## ✨ Key Features

- 🤖 **AI Assistant**: OpenRouter-powered climate expert with contextual responses
- 🌡️ **Environmental Monitoring**: Real-time climate data, deforestation alerts, ocean health tracking
- 💰 **Blockchain Funding**: Transparent project funding with smart contracts
- 🗺️ **Interactive Maps**: Satellite imagery and environmental data visualization
- 👥 **Community Platform**: Connect with climate activists and projects worldwide
- 📊 **Sustainability Tracking**: SDG progress monitoring and impact analytics

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 8+
- Git

### Automated Setup (Recommended)

**Windows:**

```bash
# Run the setup script
.\setup-project.bat
```

**Linux/Mac:**

```bash
# Run the setup script
./setup-project.sh
```

This automatically:

- ✅ Sets up environment files
- ✅ Installs all dependencies
- ✅ Tests the AI assistant
- ✅ Creates startup scripts

### Manual Setup

```bash
# 1. Clone and setup environment
git clone <this-repo>
cd ecocollab-master
cp backend/.env.example backend/.env
cp frontend/.env.local.example .env.local

# 2. Install dependencies
cd backend && npm install && cd ..
npm install

# 3. Start the application
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
npm run dev
```

## 🌐 Access the Platform

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:10000
- **AI Assistant**: Look for the floating button in the bottom-right corner!

## 🤖 AI Assistant

### Features

- **Smart AI**: Uses Google Gemma-2-9B-IT model via OpenRouter
- **Climate Expert**: Specialized in environmental and sustainability topics
- **Context Aware**: Remembers conversation history
- **Reliable**: Intelligent fallback system ensures it always responds

### Try These Commands

```
"Show me the dashboard overview"
"What climate projects need funding?"
"How's the environmental data looking?"
"Tell me about ocean health metrics"
"What's the current global temperature?"
```

## 🗺️ Platform Sections

### Dashboard (`/dashboard`)

Real-time climate metrics, environmental alerts, project status, and your sustainability score.

### Projects (`/projects`)

Browse climate initiatives, fund projects with cryptocurrency, track milestones, and view impact metrics.

### Environmental Data (`/data`)

Satellite imagery analysis, deforestation monitoring, ocean health tracking, and air quality measurements.

### Maps (`/maps`)

Interactive global environmental map with real-time satellite overlays and monitoring stations.

### Community (`/community`)

Connect with climate activists, join forums, participate in challenges, and earn badges.

### Funding (`/funding`)

Explore opportunities, blockchain transparency, smart contracts, and carbon credit trading.

## 🔧 Development

### Project Structure

```
ecocollab-master/
├── backend/              # Express.js API server
├── frontend/            # Next.js frontend (if separate)
├── components/          # React components
├── app/                # Next.js app directory
├── lib/                # Shared utilities
└── public/             # Static assets
```

### API Endpoints

- `POST /api/ai-chat` - AI Assistant
- `GET /api/environmental-data` - Environmental data
- `GET /api/projects` - Climate projects
- `GET /api/health` - System health check

## 📚 Documentation

- **[QUICK-START.md](QUICK-START.md)** - Get running in 5 minutes
- **[README-USAGE.md](README-USAGE.md)** - Complete usage guide
- **[AI_ASSISTANT_IMPLEMENTATION_SUMMARY.md](AI_ASSISTANT_IMPLEMENTATION_SUMMARY.md)** - AI technical details
- **[GITHUB-PUSH-GUIDE.md](GITHUB-PUSH-GUIDE.md)** - Repository management

## 🧪 Testing

```bash
# Test AI Assistant
node test-ai-assistant.js

# Test all APIs (backend)
cd backend && npm run test
```

## ⚡ Ready-to-Use APIs

### ✅ Working APIs

- **OpenRouter AI**: Google Gemma-2-9B-IT model (free tier)
- **OpenWeather**: Weather and air quality data
- **Mapbox**: Maps, geocoding, satellite imagery

### 🔄 Mock APIs with Realistic Data

- Environmental monitoring
- Project management
- Blockchain funding
- Community features

## 🎯 Technology Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **AI**: OpenRouter API (Google Gemma-2-9B-IT)
- **APIs**: OpenWeather, Mapbox
- **Database**: Supabase (configured)
- **Blockchain**: Ethereum integration
- **Deployment**: Vercel (frontend), Render (backend)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- Check [QUICK-START.md](QUICK-START.md) for immediate help
- Read [README-USAGE.md](README-USAGE.md) for detailed documentation
- Open GitHub Issues for bugs and feature requests

## 🌟 Acknowledgments

- OpenRouter for AI API access
- OpenWeather for environmental data
- Mapbox for mapping services
- All climate activists and developers working to save our planet

---

**Made with 💚 for the planet**

_Empowering climate action through technology_
