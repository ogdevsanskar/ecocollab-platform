import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

import requests
import base64
import json
from PIL import Image
import numpy as np
import io

def test_ml_server():
    """Test the ML server endpoints"""
    
    print("🧪 Testing EcoCollab ML Server Integration")
    print("=" * 50)
    
    base_url = "http://localhost:8080"
    
    # Test 1: Health Check
    print("\n1. Testing health endpoint...")
    try:
        response = requests.get(f"{base_url}/health", timeout=5)
        print(f"   Status: {response.status_code}")
        print(f"   Response: {response.json()}")
    except requests.exceptions.ConnectionError:
        print("   ❌ ML server is not running")
        print("   💡 Run 'python ml-server/main.py' to start the server")
        return False
    except Exception as e:
        print(f"   ❌ Error: {e}")
        return False
    
    # Test 2: Create a dummy image for testing
    print("\n2. Creating test image...")
    try:
        # Create a simple test image
        test_image = Image.new('RGB', (224, 224), color='green')
        img_buffer = io.BytesIO()
        test_image.save(img_buffer, format='JPEG')
        img_buffer.seek(0)
        
        # Convert to base64
        img_base64 = base64.b64encode(img_buffer.getvalue()).decode('utf-8')
        print("   ✅ Test image created successfully")
        
    except Exception as e:
        print(f"   ❌ Error creating test image: {e}")
        return False
    
    # Test 3: Test prediction endpoint
    print("\n3. Testing prediction endpoint...")
    try:
        payload = {
            "image_base64": img_base64,
            "meta": {
                "test": True,
                "filename": "test_image.jpg"
            }
        }
        
        response = requests.post(
            f"{base_url}/predict", 
            json=payload,
            timeout=30
        )
        
        print(f"   Status: {response.status_code}")
        if response.ok:
            result = response.json()
            print(f"   Danger Level: {result.get('danger_level', 'N/A')}")
            print(f"   Confidence: {result.get('confidence', 0):.2%}")
            if result.get('probability_scores'):
                print("   Probability Scores:")
                for level, prob in result['probability_scores'].items():
                    print(f"     {level}: {prob:.2%}")
        else:
            print(f"   ❌ Error: {response.text}")
            
    except Exception as e:
        print(f"   ❌ Error: {e}")
        return False
    
    # Test 4: Test Next.js API proxy
    print("\n4. Testing Next.js API proxy...")
    try:
        nextjs_url = "http://localhost:3000/api/ml/predict"
        response = requests.post(
            nextjs_url,
            json=payload,
            timeout=30
        )
        
        print(f"   Status: {response.status_code}")
        if response.ok:
            result = response.json()
            print(f"   ✅ Next.js proxy working")
            print(f"   Processed by: {result.get('processed_by', 'Unknown')}")
        else:
            print(f"   ⚠️  Next.js API might not be running: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print("   ⚠️  Next.js development server not running")
        print("   💡 Run 'npm run dev' to start Next.js")
    except Exception as e:
        print(f"   ❌ Error: {e}")
    
    print("\n" + "=" * 50)
    print("✅ ML Server integration test completed!")
    print("\n📋 Next Steps:")
    print("   1. Ensure both ML server and Next.js are running")
    print("   2. Visit http://localhost:3000/data to test the UI")
    print("   3. Upload images in the 'AI Danger Level Prediction' section")
    
    return True

if __name__ == "__main__":
    test_ml_server()
