# 🤖 ML Model Integration Guide

## Overview

This guide explains how to integrate your trained ML model (.pkl file) with the EcoCollab platform for real-time environmental danger level prediction.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js App   │    │   FastAPI ML    │    │   ML Model      │
│   (Frontend)    │───▶│   Server        │───▶│   (.pkl file)   │
│   Port: 3000    │    │   Port: 8080    │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### 1. Setup ML Server

**Option A: Using the startup script (Recommended)**
```bash
# Windows
npm run setup:ml
# or
start-ml-server.bat

# Linux/Mac  
chmod +x start-ml-server.sh
./start-ml-server.sh
```

**Option B: Manual setup**
```bash
cd ml-server
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate     # Windows

pip install -r requirements.txt
python main.py
```

### 2. Start Next.js Development Server
```bash
npm run dev
```

### 3. Test the Integration
```bash
npm run ml:test
```

## 📁 File Structure

```
ml-server/
├── main.py              # FastAPI server with model loading
├── requirements.txt     # Python dependencies
├── Dockerfile          # Container configuration
└── venv/               # Virtual environment (auto-created)

app/api/ml/predict/
└── route.ts            # Next.js API proxy

components/
├── ml-danger-predictor.tsx  # Main ML component
└── ml-predictor.css        # Styling

climate_emergency_model_complete.pkl  # Your trained model
```

## 🎯 Features Implemented

### Frontend (React Component)
- ✅ **Multi-image upload** with drag & drop
- ✅ **Real-time processing** with progress indicators
- ✅ **Danger level prediction** (Low/Medium/High/Critical)
- ✅ **Confidence scores** and probability breakdowns
- ✅ **Clean UI/UX** with loading states
- ✅ **Error handling** with fallback messaging

### Backend (FastAPI Server)
- ✅ **Model loading** (joblib/pickle support)
- ✅ **Image feature extraction** (color, texture, brightness)
- ✅ **Base64 image processing**
- ✅ **Health checks** and monitoring endpoints
- ✅ **CORS configuration** for Next.js integration

### API Integration
- ✅ **Secure proxy** (Next.js API route)
- ✅ **Error handling** with service availability checks
- ✅ **Environment configuration**
- ✅ **Request/response logging**

## 🔧 Configuration

### Environment Variables (.env.local)
```bash
MODEL_SERVER_URL=http://localhost:8080
MODEL_SERVER_KEY=change_me_for_production
```

### Model Requirements
- **Format**: .pkl (joblib or pickle)
- **Input**: Feature arrays or image data
- **Output**: Classification or regression predictions
- **Features**: Automatically extracted from uploaded images

## 📊 API Endpoints

### ML Server (FastAPI)
- `GET /` - Server info and model status
- `GET /health` - Health check
- `POST /predict` - Image prediction (base64)
- `POST /predict-file` - Direct file upload
- `GET /docs` - Interactive API documentation

### Next.js API
- `POST /api/ml/predict` - Secure proxy to ML server
- `GET /api/ml/predict` - API status and info

## 🧪 Testing

### 1. Test ML Server
```bash
# Check if server is running
curl http://localhost:8080/health

# Test prediction with sample data
npm run ml:test
```

### 2. Test Frontend Integration
1. Visit http://localhost:3000/data
2. Navigate to "Data Collection" tab
3. Use "AI Danger Level Prediction" section
4. Upload environmental images
5. Click "Analyze" or "Analyze All"

## 🎨 UI Components

### Main Features
- **Upload Area**: Drag & drop or click to upload
- **Image Grid**: Preview with processing status
- **Results Display**: Color-coded danger levels
- **Progress Indicators**: Real-time processing feedback
- **Error Handling**: User-friendly error messages

### Danger Level Colors
- 🟢 **Low**: Green (#22c55e)
- 🟡 **Medium**: Yellow (#f59e0b)  
- 🔴 **High**: Red (#ef4444)
- ⚡ **Critical**: Dark Red (#dc2626)

## 🔀 Deployment Options

### 1. Local Development
```bash
npm run dev        # Next.js on :3000
npm run ml:server  # ML server on :8080
```

### 2. Docker Deployment
```bash
cd ml-server
docker build -t ecocollab-ml .
docker run -p 8080:8080 ecocollab-ml
```

### 3. Cloud Deployment
- **Google Cloud Run**: Auto-scaling serverless
- **AWS ECS**: Container orchestration
- **Azure Container Instances**: Simple deployment
- **Heroku**: Easy deployment with buildpacks

## 🛠️ Customization

### Modify Feature Extraction
Edit `extract_image_features()` in `ml-server/main.py`:
```python
def extract_image_features(image_data: bytes) -> List[float]:
    # Add your custom feature extraction logic
    # Examples: SIFT, HOG, CNN features, etc.
    pass
```

### Add New Prediction Types
Extend the danger level mapping in `predict_danger_level()`:
```python
def predict_danger_level(features: List[float]) -> tuple:
    # Customize prediction logic
    # Add new categories, thresholds, etc.
    pass
```

### Customize UI
Modify `components/ml-danger-predictor.tsx`:
- Add new result visualizations
- Change styling and animations
- Add export/sharing features

## 🚨 Troubleshooting

### Common Issues

**1. ML Server Not Starting**
```bash
# Check Python installation
python --version

# Check dependencies
pip list

# Reinstall requirements
pip install -r ml-server/requirements.txt
```

**2. Model Loading Errors**
```bash
# Verify model file exists
ls -la climate_emergency_model_complete.pkl

# Check model compatibility
python -c "import joblib; print(joblib.load('climate_emergency_model_complete.pkl'))"
```

**3. Next.js API Errors**
- Ensure ML server is running on port 8080
- Check CORS configuration
- Verify environment variables

**4. Image Upload Issues**
- Check file size limits
- Verify image formats (JPEG, PNG supported)
- Ensure base64 encoding is working

### Debug Commands
```bash
# Check server logs
npm run ml:server

# Test API endpoints
curl -X POST http://localhost:8080/predict -H "Content-Type: application/json" -d '{"features": [1,2,3,4,5]}'

# Verify Next.js proxy
curl http://localhost:3000/api/ml/predict
```

## 📈 Performance Optimization

### ML Server
- Use GPU for heavy models
- Implement model caching
- Add request batching
- Use async processing for multiple images

### Frontend
- Implement image compression
- Add upload progress tracking
- Cache prediction results
- Optimize re-renders with React.memo

## 🔐 Security Considerations

- **API Keys**: Never expose ML server URLs in client code
- **Input Validation**: Sanitize uploaded images
- **Rate Limiting**: Prevent API abuse
- **Authentication**: Add user authentication for production
- **HTTPS**: Use TLS in production environments

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [Scikit-learn Model Persistence](https://scikit-learn.org/stable/model_persistence.html)
- [Docker Deployment Guide](https://docs.docker.com/get-started/)

---

## 🎉 Success!

Your ML model is now fully integrated with the EcoCollab platform! Users can upload environmental images and get real-time danger level predictions with confidence scores.

**Next Steps:**
1. Test with real environmental images
2. Fine-tune the feature extraction for your specific model
3. Add monitoring and analytics
4. Deploy to production environment
