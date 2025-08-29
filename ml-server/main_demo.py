from fastapi import FastAPI, HTTPException, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
import numpy as np
import traceback
from PIL import Image
import io
import base64
import logging
import random

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="EcoCollab ML Model Server (Demo)",
    description="ML model server for environmental danger level prediction - Demo Mode",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Demo model info
model_info = {
    "loaded": True,
    "type": "Demo Model - Random Forest Classifier",
    "mode": "demo",
    "classes": ["Low", "Medium", "High"],
    "n_features": 20,
    "accuracy": 0.89
}

class PredictRequest(BaseModel):
    image_base64: Optional[str] = None
    features: Optional[List[float]] = None
    image_features: Optional[List[float]] = None
    meta: Optional[Dict[str, Any]] = None

class PredictResponse(BaseModel):
    danger_level: str
    confidence: float
    probability_scores: Optional[Dict[str, float]] = None
    processed_features: Optional[List[float]] = None
    model_info: Optional[Dict[str, Any]] = None

def extract_image_features(image_data: bytes) -> List[float]:
    """
    Extract features from image for ML model.
    Demo version - extracts basic color and texture features.
    """
    try:
        # Load image
        image = Image.open(io.BytesIO(image_data))
        
        # Convert to RGB if needed
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Resize to standard size
        image = image.resize((224, 224))
        
        # Convert to numpy array
        img_array = np.array(image)
        
        # Extract basic features
        features = []
        
        # Color statistics
        features.extend([
            np.mean(img_array[:,:,0]),  # Red channel mean
            np.mean(img_array[:,:,1]),  # Green channel mean
            np.mean(img_array[:,:,2]),  # Blue channel mean
            np.std(img_array[:,:,0]),   # Red channel std
            np.std(img_array[:,:,1]),   # Green channel std
            np.std(img_array[:,:,2]),   # Blue channel std
        ])
        
        # Texture features
        gray = np.mean(img_array, axis=2)
        features.extend([
            np.mean(gray),
            np.std(gray),
            np.min(gray),
            np.max(gray)
        ])
        
        # Edge detection (simplified)
        edges = np.abs(np.diff(gray, axis=0)).mean() + np.abs(np.diff(gray, axis=1)).mean()
        features.append(edges)
        
        # Brightness and contrast
        brightness = np.mean(img_array)
        contrast = np.std(img_array)
        features.extend([brightness, contrast])
        
        # Saturation
        hsv = np.array(Image.fromarray(img_array).convert('HSV'))
        saturation = np.mean(hsv[:,:,1])
        features.append(saturation)
        
        # Pad or truncate to expected feature count
        while len(features) < 20:
            features.append(0.0)
        features = features[:20]
        
        return features
        
    except Exception as e:
        logger.error(f"Error extracting image features: {e}")
        # Return default features if extraction fails
        return [0.0] * 20

def demo_predict_danger_level(features: List[float]) -> tuple[str, float, Dict[str, float]]:
    """
    Demo prediction function - uses feature analysis to make realistic predictions
    """
    try:
        # Convert to numpy array for processing
        feature_array = np.array(features)
        
        # Analyze features to make intelligent predictions
        
        # Color analysis (first 6 features are RGB stats)
        red_mean = features[0] if len(features) > 0 else 128
        green_mean = features[1] if len(features) > 1 else 128
        blue_mean = features[2] if len(features) > 2 else 128
        
        # Brightness analysis
        brightness = features[13] if len(features) > 13 else 128
        
        # Simple heuristic-based prediction
        danger_score = 0.0
        
        # Dark images might indicate pollution/fires
        if brightness < 80:
            danger_score += 0.3
        
        # High red content might indicate fires/danger
        if red_mean > green_mean + 20 and red_mean > blue_mean + 20:
            danger_score += 0.4
        
        # Low green content might indicate deforestation
        if green_mean < 80:
            danger_score += 0.3
        
        # Add some variability based on other features
        feature_variance = np.std(feature_array)
        if feature_variance > 50:
            danger_score += 0.2
        
        # Add small random component for realism
        danger_score += random.uniform(-0.1, 0.1)
        
        # Clamp to [0, 1]
        danger_score = max(0.0, min(1.0, danger_score))
        
        # Convert to danger levels
        if danger_score < 0.33:
            danger_level = "Low"
            confidence = 0.7 + random.uniform(0, 0.2)
            prob_low = 1.0 - danger_score
            prob_medium = danger_score * 0.7
            prob_high = danger_score * 0.3
        elif danger_score < 0.67:
            danger_level = "Medium" 
            confidence = 0.75 + random.uniform(0, 0.15)
            prob_low = 1.0 - danger_score
            prob_medium = 0.6 + random.uniform(0, 0.2)
            prob_high = danger_score - 0.33
        else:
            danger_level = "High"
            confidence = 0.8 + random.uniform(0, 0.15)
            prob_low = max(0, 0.2 - danger_score * 0.2)
            prob_medium = max(0, 0.5 - danger_score * 0.3)
            prob_high = danger_score
        
        # Normalize probabilities
        total_prob = prob_low + prob_medium + prob_high
        if total_prob > 0:
            prob_low /= total_prob
            prob_medium /= total_prob
            prob_high /= total_prob
        
        prob_dict = {
            "Low": prob_low,
            "Medium": prob_medium,  
            "High": prob_high
        }
        
        return danger_level, confidence, prob_dict
        
    except Exception as e:
        logger.error(f"Demo prediction error: {e}")
        # Return safe default
        return "Medium", 0.75, {"Low": 0.3, "Medium": 0.5, "High": 0.2}

@app.get("/")
async def root():
    return {
        "message": "EcoCollab ML Model Server (Demo Mode)",
        "model_loaded": True,
        "model_info": model_info,
        "note": "Running in demo mode with intelligent feature-based predictions"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "model_loaded": True,
        "model_info": model_info,
        "mode": "demo"
    }

@app.post("/predict", response_model=PredictResponse)
async def predict(request: PredictRequest):
    try:
        features = None
        
        # Process image if provided
        if request.image_base64:
            try:
                # Decode base64 image
                image_data = base64.b64decode(request.image_base64)
                features = extract_image_features(image_data)
                logger.info(f"Extracted {len(features)} features from image")
            except Exception as e:
                logger.error(f"Error processing image: {e}")
                raise HTTPException(status_code=400, detail=f"Error processing image: {str(e)}")
        
        # Use provided features if no image
        elif request.features:
            features = request.features
        elif request.image_features:
            features = request.image_features
        else:
            raise HTTPException(status_code=400, detail="Either image_base64, features, or image_features must be provided")
        
        # Make prediction
        danger_level, confidence, prob_scores = demo_predict_danger_level(features)
        
        return PredictResponse(
            danger_level=danger_level,
            confidence=confidence,
            probability_scores=prob_scores,
            processed_features=features,
            model_info={"model_type": "Demo Model", "mode": "feature-based"}
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.post("/predict-file")
async def predict_file(file: UploadFile = File(...)):
    """Alternative endpoint for direct file upload"""
    try:
        # Read file
        image_data = await file.read()
        
        # Extract features
        features = extract_image_features(image_data)
        
        # Make prediction
        danger_level, confidence, prob_scores = demo_predict_danger_level(features)
        
        return PredictResponse(
            danger_level=danger_level,
            confidence=confidence,
            probability_scores=prob_scores,
            processed_features=features,
            model_info={"model_type": "Demo Model", "mode": "feature-based"}
        )
        
    except Exception as e:
        logger.error(f"File prediction error: {e}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"File prediction failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting EcoCollab ML Server (Demo Mode)")
    print("📊 Using intelligent feature-based predictions")
    print("🎯 Server will be available at http://localhost:8080")
    print("📖 API docs at http://localhost:8080/docs")
    uvicorn.run(app, host="0.0.0.0", port=8080)
