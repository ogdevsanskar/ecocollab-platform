"use client";

import React, { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import "./ml-predictor.css";
import {
  Camera,
  Upload,
  Brain,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileImage,
  RotateCcw,
  Download,
  Eye,
  Trash2,
} from "lucide-react";

interface PredictionResult {
  danger_level: string;
  confidence: number;
  probability_scores?: Record<string, number>;
  timestamp?: string;
  processed_by?: string;
  note?: string;
}

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  result?: PredictionResult;
  isProcessing: boolean;
  error?: string;
}

// Utility function to get width class based on percentage
const getWidthClass = (percentage: number): string => {
  const percent = Math.round(percentage);
  if (percent <= 0) return "w-0";
  if (percent >= 100) return "w-full";
  if (percent <= 12) return `w-${Math.max(1, Math.round(percent / 12))}/${Math.round(12 / Math.max(1, Math.round(percent / 12)))}`;
  if (percent <= 25) return "w-1/4";
  if (percent <= 33) return "w-1/3";
  if (percent <= 50) return "w-1/2";
  if (percent <= 66) return "w-2/3";
  if (percent <= 75) return "w-3/4";
  return "w-full";
};

export default function MLDangerPredictor() {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = useCallback((files: FileList) => {
    const newImages: UploadedImage[] = Array.from(files)
      .filter(file => file.type.startsWith('image/'))
      .map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        preview: URL.createObjectURL(file),
        isProcessing: false,
      }));

    setUploadedImages(prev => [...prev, ...newImages]);
  }, []);

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const predictDangerLevel = async (imageId: string) => {
    const image = uploadedImages.find(img => img.id === imageId);
    if (!image) return;

    // Update processing state
    setUploadedImages(prev => 
      prev.map(img => 
        img.id === imageId 
          ? { ...img, isProcessing: true, error: undefined }
          : img
      )
    );

    try {
      // Convert image to base64
      const base64Image = await convertFileToBase64(image.file);

      // Call ML API
      const response = await fetch('/api/ml/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image_base64: base64Image,
          meta: {
            filename: image.file.name,
            size: image.file.size,
            type: image.file.type,
          }
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Prediction failed');
      }

      // Update with result
      setUploadedImages(prev => 
        prev.map(img => 
          img.id === imageId 
            ? { ...img, result, isProcessing: false }
            : img
        )
      );

    } catch (error: any) {
      console.error('Prediction error:', error);
      setUploadedImages(prev => 
        prev.map(img => 
          img.id === imageId 
            ? { 
                ...img, 
                isProcessing: false, 
                error: error.message || 'Failed to predict danger level'
              }
            : img
        )
      );
    }
  };

  const predictAllImages = async () => {
    setIsProcessing(true);
    const imagesToProcess = uploadedImages.filter(img => !img.result && !img.isProcessing);
    
    for (const image of imagesToProcess) {
      await predictDangerLevel(image.id);
      // Small delay between predictions to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    setIsProcessing(false);
  };

  const removeImage = (imageId: string) => {
    setUploadedImages(prev => {
      const imageToRemove = prev.find(img => img.id === imageId);
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.preview);
      }
      return prev.filter(img => img.id !== imageId);
    });
  };

  const clearAllImages = () => {
    uploadedImages.forEach(img => URL.revokeObjectURL(img.preview));
    setUploadedImages([]);
  };

  const getDangerColor = (dangerLevel: string) => {
    switch (dangerLevel?.toLowerCase()) {
      case 'low': return '#22c55e';
      case 'medium': return '#f59e0b';
      case 'high': return '#ef4444';
      case 'critical': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const getDangerIcon = (dangerLevel: string) => {
    switch (dangerLevel?.toLowerCase()) {
      case 'low': return CheckCircle;
      case 'medium': return Clock;
      case 'high': 
      case 'critical': 
        return AlertTriangle;
      default: return Brain;
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const stats = {
    total: uploadedImages.length,
    processed: uploadedImages.filter(img => img.result).length,
    processing: uploadedImages.filter(img => img.isProcessing).length,
    errors: uploadedImages.filter(img => img.error).length,
  };

  return (
    <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Brain className="w-5 h-5 mr-2 text-[#328CC1]" />
            AI Danger Level Prediction
          </div>
          {uploadedImages.length > 0 && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={predictAllImages}
                disabled={isProcessing || stats.processed === stats.total}
                className="border-[#328CC1]/40 text-[#328CC1] hover:bg-[#328CC1]/10"
              >
                <Brain className="w-4 h-4 mr-1" />
                Analyze All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllImages}
                className="border-red-500/40 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Clear All
              </Button>
            </div>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Stats */}
        {uploadedImages.length > 0 && (
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#328CC1]">{stats.total}</p>
              <p className="text-xs text-gray-400">Total</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-400">{stats.processed}</p>
              <p className="text-xs text-gray-400">Analyzed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-400">{stats.processing}</p>
              <p className="text-xs text-gray-400">Processing</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-400">{stats.errors}</p>
              <p className="text-xs text-gray-400">Errors</p>
            </div>
          </div>
        )}

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-[#328CC1] bg-[#328CC1]/10' 
              : 'border-[#328CC1]/40 hover:border-[#328CC1]/60'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Camera className="w-12 h-12 text-[#328CC1] mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Upload Environmental Images</h3>
          <p className="text-gray-300 mb-4">
            Upload images to analyze environmental danger levels using AI
          </p>
          <div className="flex gap-3 justify-center">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
              className="hidden"
              id="image-upload"
              aria-label="Upload environmental images"
              title="Select multiple images for analysis"
            />
            <Button
              variant="outline"
              className="border-[#328CC1]/40 text-[#328CC1] hover:bg-[#328CC1]/10"
              onClick={() => document.getElementById('image-upload')?.click()}
            >
              <Upload className="w-4 h-4 mr-2" />
              Choose Files
            </Button>
            <Button
              variant="outline"
              className="border-[#328CC1]/40 text-[#328CC1] hover:bg-[#328CC1]/10"
              onClick={() => {
                // Camera access would go here
                alert('Camera access would be implemented here');
              }}
            >
              <Camera className="w-4 h-4 mr-2" />
              Take Photo
            </Button>
          </div>
        </div>

        {/* Uploaded Images */}
        {uploadedImages.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Uploaded Images</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {uploadedImages.map((image) => (
                <Card key={image.id} className="bg-black/20 border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Image Preview */}
                      <div className="relative w-24 h-24 flex-shrink-0">
                        <Image
                          src={image.preview}
                          alt="Environmental image preview"
                          width={96}
                          height={96}
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeImage(image.id)}
                          className="absolute -top-2 -right-2 w-6 h-6 p-0 bg-red-500 hover:bg-red-600 text-white rounded-full"
                        >
                          ×
                        </Button>
                      </div>
                      
                      {/* Image Info and Results */}
                      <div className="flex-1 space-y-3">
                        <div>
                          <p className="font-medium text-sm truncate">{image.file.name}</p>
                          <p className="text-xs text-gray-400">
                            {(image.file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>

                        {/* Processing State */}
                        {image.isProcessing && (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Brain className="w-4 h-4 text-[#328CC1] animate-pulse" />
                              <span className="text-sm text-[#328CC1]">Analyzing...</span>
                            </div>
                            <Progress value={undefined} className="h-2" />
                          </div>
                        )}

                        {/* Error State */}
                        {image.error && (
                          <Alert className="border-red-500/20 bg-red-500/10">
                            <AlertTriangle className="h-4 w-4 text-red-400" />
                            <AlertDescription className="text-red-400 text-sm">
                              {image.error}
                            </AlertDescription>
                          </Alert>
                        )}

                        {/* Results */}
                        {image.result && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                {React.createElement(getDangerIcon(image.result.danger_level), {
                                  className: "w-4 h-4",
                                  style: { color: getDangerColor(image.result.danger_level) }
                                })}
                                <Badge 
                                  variant="outline" 
                                  style={{ 
                                    borderColor: getDangerColor(image.result.danger_level),
                                    color: getDangerColor(image.result.danger_level)
                                  }}
                                >
                                  {image.result.danger_level}
                                </Badge>
                              </div>
                              <span className="text-sm text-gray-400">
                                {(image.result.confidence * 100).toFixed(1)}% confidence
                              </span>
                            </div>

                            {/* Probability Scores */}
                            {image.result.probability_scores && (
                              <div className="space-y-1">
                                {Object.entries(image.result.probability_scores).map(([level, prob]) => (
                                  <div key={level} className="flex items-center justify-between text-xs">
                                    <span className="text-gray-300">{level}</span>
                                    <div className="flex items-center gap-2">
                                      <div className="w-16 h-1 bg-gray-700 rounded">
                                        <div 
                                          className={`h-full rounded progress-bar-${level.toLowerCase()} progress-bar-width ${getWidthClass(prob * 100)}`}
                                        />
                                      </div>
                                      <span>{(prob * 100).toFixed(0)}%</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Actions */}
                        {!image.result && !image.isProcessing && !image.error && (
                          <Button
                            size="sm"
                            onClick={() => predictDangerLevel(image.id)}
                            className="bg-[#328CC1] hover:bg-[#328CC1]/80"
                          >
                            <Brain className="w-4 h-4 mr-1" />
                            Analyze
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        {uploadedImages.length === 0 && (
          <div className="text-center text-gray-400 text-sm space-y-2">
            <p>• Upload environmental images for AI-powered danger level analysis</p>
            <p>• Supports multiple images with real-time processing</p>
            <p>• Results include confidence scores and probability breakdowns</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
