import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Get ML server URL from environment
    const modelUrl = process.env.MODEL_SERVER_URL || "http://localhost:8080";
    
    // Validate request
    if (!body.image_base64 && !body.features && !body.image_features) {
      return NextResponse.json(
        { error: "Either image_base64, features, or image_features must be provided" },
        { status: 400 }
      );
    }

    // Forward request to ML server
    const mlResponse = await fetch(`${modelUrl.replace(/\/+$/, "")}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Add API key if configured
        ...(process.env.MODEL_SERVER_KEY && {
          "x-api-key": process.env.MODEL_SERVER_KEY,
        }),
      },
      body: JSON.stringify(body),
    });

    if (!mlResponse.ok) {
      const errorText = await mlResponse.text();
      let errorMessage = errorText;
      
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.detail || errorJson.message || errorText;
      } catch {
        // Use raw text if not JSON
      }

      return NextResponse.json(
        { error: `ML Server Error: ${errorMessage}` },
        { status: mlResponse.status }
      );
    }

    const result = await mlResponse.json();
    
    // Add request metadata
    const response = {
      ...result,
      timestamp: new Date().toISOString(),
      processed_by: "EcoCollab ML Service",
    };

    return NextResponse.json(response);
    
  } catch (error: any) {
    console.error("ML API Error:", error);
    
    // Check if it's a network error (ML server not running)
    if (error.code === "ECONNREFUSED" || error.message?.includes("fetch")) {
      return NextResponse.json(
        { 
          error: "ML service unavailable. Please ensure the ML server is running.",
          details: "Run 'python ml-server/main.py' to start the ML server.",
          fallback_prediction: {
            danger_level: "Medium",
            confidence: 0.5,
            probability_scores: { "Medium": 0.5 },
            note: "Fallback prediction - ML server unavailable"
          }
        },
        { status: 503 }
      );
    }
    
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "EcoCollab ML API",
    endpoints: {
      POST: "/api/ml/predict",
      description: "Submit image for danger level prediction"
    },
    status: "active"
  });
}
