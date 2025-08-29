#!/bin/bash

# ML Server Startup Script for EcoCollab

echo "🚀 Starting EcoCollab ML Server..."
echo "================================="

# Change to ml-server directory
cd "$(dirname "$0")/ml-server"

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ to continue."
    exit 1
fi

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install requirements
echo "📥 Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

# Check if model file exists
if [ ! -f "../climate_emergency_model_complete.pkl" ]; then
    echo "⚠️  Warning: Model file 'climate_emergency_model_complete.pkl' not found in parent directory."
    echo "   The server will start but predictions may not work until the model is available."
fi

# Set environment variables
export MODEL_PATH="../climate_emergency_model_complete.pkl"
export PYTHONPATH="$(pwd)"

echo "🎯 Starting FastAPI server on http://localhost:8080"
echo "   - Health check: http://localhost:8080/health"
echo "   - API docs: http://localhost:8080/docs"
echo "   - Prediction endpoint: http://localhost:8080/predict"
echo ""
echo "Press Ctrl+C to stop the server"
echo "================================="

# Start the server
python main.py
