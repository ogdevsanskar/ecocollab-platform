# EcoCollab - Climate Action Platform

A Web3-powered climate platform combining environmental monitoring, project funding, and AI-assisted sustainability insights.

## 🌟 Features

- **🤖 AI Assistant**: OpenRouter-powered climate expert with contextual responses
- **🌍 Environmental Monitoring**: Real-time climate data, deforestation alerts, ocean health tracking
- **💰 Blockchain Funding**: Transparent project funding with smart contracts
- **🗺️ Interactive Maps**: Satellite imagery and environmental data visualization
- **👥 Community Collaboration**: Connect with climate activists worldwide
- **📊 Sustainability Tracking**: SDG progress monitoring and carbon footprint analysis

## 🚀 Quick Start

### Prerequisites

- **Node.js** (18.0.0 or higher)
- **npm** (8.0.0 or higher)
- **Git**

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd ecocollab-master
```

### 2. Environment Setup

#### Backend Environment

```bash
cd backend
cp .env.example .env
```

#### Frontend Environment

```bash
cd ..
cp frontend/.env.local.example .env.local
```

The environment files are already configured with working API keys:

- ✅ **OpenRouter AI** (Gemma-2-9B-IT model)
- ✅ **OpenWeather** (Weather & air quality data)
- ✅ **Mapbox** (Maps & geocoding)

### 3. Install Dependencies

#### Install Backend Dependencies

```bash
cd backend
npm install
```

#### Install Frontend Dependencies

```bash
cd ..
npm install
```

### 4. Start the Application

#### Terminal 1 - Start Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:10000`

#### Terminal 2 - Start Frontend

```bash
# In the root directory
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🤖 AI Assistant Usage

### Accessing the AI Assistant

1. **Look for the floating AI button** in the bottom-right corner of any page
2. **Click the button** to expand the chat interface
3. **Type your message** or ask questions about:
   - Climate data analysis
   - Project funding opportunities
   - Environmental monitoring
   - Platform navigation
   - Sustainability insights

### Example Conversations

```
You: "Show me the dashboard overview"
AI: 🌍 Your dashboard shows real-time climate metrics with 3 active alerts. Current global temperature is 1.2°C above baseline...

You: "What projects need funding?"
AI: 🌱 Found 12 active climate projects: Coral reef restoration ($125K funded), Amazon reforestation ($89K funded)...

You: "How's the climate data looking?"
AI: 📊 Environmental insights: Deforestation decreased 15% this month, ocean pH stable at 8.1...
```

### AI Features

- **🧠 Smart Responses**: Uses Google Gemma-2-9B-IT model via OpenRouter
- **💬 Context Aware**: Remembers your last 4 conversation exchanges
- **🛟 Fallback System**: Works even if the API is unavailable
- **🎯 Climate Focused**: Specialized in environmental and sustainability topics

## 🗺️ Platform Features Guide

### 1. Dashboard (`/dashboard`)

- Real-time climate metrics
- Environmental alerts
- Project funding status
- Personal sustainability score

### 2. Projects (`/projects`)

- Browse climate initiatives
- Fund projects with cryptocurrency
- Track project milestones
- View impact metrics

### 3. Environmental Data (`/data`)

- Satellite imagery analysis
- Deforestation monitoring
- Ocean health tracking
- Air quality measurements

### 4. Maps (`/maps`)

- Interactive global environmental map
- Real-time satellite overlays
- Climate monitoring stations
- Project locations

### 5. Community (`/community`)

- Connect with climate activists
- Join discussion forums
- Participate in challenges
- Earn sustainability badges

### 6. Funding (`/funding`)

- Explore funding opportunities
- Blockchain-based transparency
- Smart contract automation
- Carbon credit trading

## 🔧 Development

### Project Structure

```
ecocollab-master/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   ├── config/         # Configuration files
│   │   └── types/          # TypeScript definitions
│   └── .env                # Backend environment variables
├── frontend/               # Next.js frontend (if separate)
├── components/             # React components
├── lib/                   # Shared utilities
├── app/                   # Next.js app directory
├── public/                # Static assets
└── .env.local             # Frontend environment variables
```

### Available Scripts

#### Backend

```bash
npm run dev         # Start development server with nodemon
npm run build       # Compile TypeScript
npm start          # Start production server
npm test           # Run tests
```

#### Frontend

```bash
npm run dev        # Start Next.js development server
npm run build      # Build for production
npm start         # Start production server
npm run lint      # Run ESLint
```

### API Endpoints

#### AI Chat

```bash
POST /api/ai-chat
{
  "message": "Your question here",
  "history": []
}
```

#### Environmental Data

```bash
GET /api/environmental-data?type=weather&lat=40.7128&lng=-74.0060
GET /api/environmental-data?type=deforestation
GET /api/environmental-data?type=ocean-health
```

#### Projects

```bash
GET /api/projects              # Get all projects
GET /api/projects/:id          # Get specific project
POST /api/projects             # Create new project
PUT /api/projects/:id/fund     # Fund a project
```

## 🧪 Testing

### Test AI Assistant

```bash
node test-ai-assistant.js
```

This will test:

- ✅ OpenRouter API connectivity
- ✅ AI model responses
- ✅ Fallback system functionality

### Test All APIs

```bash
cd backend
npm run test:apis
```

## 🔑 API Keys & Configuration

### Current Working APIs

- **✅ OpenRouter AI**: `google/gemma-2-9b-it:free` model
- **✅ OpenWeather**: Weather and air quality data
- **✅ Mapbox**: Maps, geocoding, and satellite imagery

### Adding New API Keys

1. **Edit environment files**:

   - `backend/.env` for backend services
   - `.env.local` for frontend services

2. **Update configuration files**:

   - `backend/src/config/working-api-config.ts`
   - `lib/api-config.ts`

3. **Test the new APIs**:
   ```bash
   node test-ai-assistant.js
   ```

## 🚨 Troubleshooting

### AI Assistant Not Responding

1. Check if backend is running on port 10000
2. Verify API key in `backend/.env`
3. Test with: `node test-ai-assistant.js`
4. Check browser console for errors

### Frontend Not Connecting to Backend

1. Ensure backend is running on `http://localhost:10000`
2. Check `NEXT_PUBLIC_API_URL` in `.env.local`
3. Verify CORS settings in backend

### Environment Variables Not Loading

1. Restart development servers after changing `.env` files
2. Ensure file names are exactly `.env` and `.env.local`
3. Check that variables start with `NEXT_PUBLIC_` for frontend

### Port Conflicts

```bash
# Kill processes on specific ports
npx kill-port 3000  # Frontend
npx kill-port 10000 # Backend
```

## 📊 Monitoring & Analytics

### API Usage

- Monitor OpenRouter usage (free tier has limits)
- Track API response times
- Check error rates in console logs

### Performance Metrics

- Frontend bundle size
- API response times
- Database query performance
- Real-time monitoring effectiveness

## 🌍 Deployment

### Backend Deployment (Render)

1. Connect your repository to Render
2. Set environment variables in Render dashboard
3. Deploy with build command: `npm run build`
4. Start command: `npm start`

### Frontend Deployment (Vercel)

1. Connect repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **GitHub Issues**: Report bugs and request features
- **Community Discord**: Join our climate tech community
- **Email Support**: support@ecocollab.org

## 🎯 Roadmap

- [ ] **Mobile App**: React Native implementation
- [ ] **Advanced AI**: GPT-4 integration for premium features
- [ ] **IoT Integration**: Direct sensor data feeds
- [ ] **NFT Marketplace**: Environmental impact NFTs
- [ ] **DAO Governance**: Community-driven decision making

---

**Made with 💚 for the planet**

_EcoCollab - Empowering climate action through technology_
