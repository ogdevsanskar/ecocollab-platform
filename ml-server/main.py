from fastapi import FastAPI, HTTPException, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
import joblib
import pickle
import numpy as np
import traceback
from PIL import Image
import io
import base64
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="EcoCollab ML Model Server",
    description="ML model server for environmental danger level prediction",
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

# Model loading
MODEL_PATH = os.environ.get("MODEL_PATH", "../climate_emergency_model_complete.pkl")
model = None
model_info = {}

def load_model():
    global model, model_info
    try:
        # Try joblib first, then pickle
        try:
            model = joblib.load(MODEL_PATH)
            model_info["loader"] = "joblib"
            logger.info(f"Model loaded successfully with joblib from {MODEL_PATH}")
        except:
            with open(MODEL_PATH, 'rb') as f:
                model = pickle.load(f)
            model_info["loader"] = "pickle"
            logger.info(f"Model loaded successfully with pickle from {MODEL_PATH}")
        
        # Get model info
        model_info.update({
            "type": str(type(model)),
            "loaded": True,
            "path": MODEL_PATH
        })
        
        # Try to get model attributes
        if hasattr(model, 'n_features_in_'):
            model_info["n_features"] = model.n_features_in_
        if hasattr(model, 'classes_'):
            model_info["classes"] = model.classes_.tolist()
            
    except Exception as e:
        logger.error(f"Failed to load model: {e}")
        traceback.print_exc()
        model_info = {"loaded": False, "error": str(e)}

# Load model on startup
load_model()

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
    This is a simplified feature extraction - you may need to adapt based on your model's requirements.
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
        
        # Extract basic features (you may need to adapt this based on your model)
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
        features = features[:20]  # Limit to 20 features
        
        return features
        
    except Exception as e:
        logger.error(f"Error extracting image features: {e}")
        # Return default features if extraction fails
        return [0.0] * 20

def predict_danger_level(features: List[float]) -> tuple[str, float, Dict[str, float]]:
    """
    Predict danger level from features
    """
    try:
        # Ensure features is the right shape
        X = np.array(features).reshape(1, -1)
        
        # Make prediction
        if hasattr(model, 'predict_proba'):
            # Classification model with probabilities
            probabilities = model.predict_proba(X)[0]
            classes = getattr(model, 'classes_', ['Low', 'Medium', 'High'])
            
            # Map probabilities to danger levels
            prob_dict = {str(classes[i]): float(probabilities[i]) for i in range(len(classes))}
            
            # Get the predicted class
            predicted_class = classes[np.argmax(probabilities)]
            confidence = float(np.max(probabilities))
            
            return str(predicted_class), confidence, prob_dict
            
        elif hasattr(model, 'predict'):
            # Classification or regression model
            prediction = model.predict(X)[0]
            
            # Convert prediction to danger level
            if isinstance(prediction, (int, float)):
                # Numeric prediction - convert to danger level
                if prediction < 0.33:
                    danger_level = "Low"
                    confidence = 1.0 - prediction
                elif prediction < 0.67:
                    danger_level = "Medium"
                    confidence = 0.8
                else:
                    danger_level = "High"
                    confidence = prediction
                    
                prob_dict = {
                    "Low": max(0, 1.0 - prediction),
                    "Medium": max(0, 1.0 - abs(prediction - 0.5) * 2),
                    "High": max(0, prediction)
                }
            else:
                # String prediction
                danger_level = str(prediction)
                confidence = 0.85  # Default confidence
                prob_dict = {danger_level: confidence}
                
            return danger_level, confidence, prob_dict
        else:
            # Fallback
            return "Medium", 0.5, {"Medium": 0.5}
            
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        # Return safe default
        return "Medium", 0.5, {"Medium": 0.5, "Error": str(e)}

@app.get("/")
async def root():
    return {
        "message": "EcoCollab ML Model Server",
        "model_loaded": model is not None,
        "model_info": model_info
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy" if model is not None else "unhealthy",
        "model_loaded": model is not None,
        "model_info": model_info
    }

@app.post("/predict", response_model=PredictResponse)
async def predict(request: PredictRequest):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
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
        danger_level, confidence, prob_scores = predict_danger_level(features)
        
        return PredictResponse(
            danger_level=danger_level,
            confidence=confidence,
            probability_scores=prob_scores,
            processed_features=features,
            model_info={"model_type": model_info.get("type", "unknown")}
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
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    try:
        # Read file
        image_data = await file.read()
        
        # Extract features
        features = extract_image_features(image_data)
        
        # Make prediction
        danger_level, confidence, prob_scores = predict_danger_level(features)
        
        return PredictResponse(
            danger_level=danger_level,
            confidence=confidence,
            probability_scores=prob_scores,
            processed_features=features,
            model_info={"model_type": model_info.get("type", "unknown")}
        )
        
    except Exception as e:
        logger.error(f"File prediction error: {e}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"File prediction failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)
