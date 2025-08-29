"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  MapPin, AlertTriangle, Thermometer, Droplets, 
  Wind, TreePine, Fish, Zap, Activity, Globe, Satellite
} from 'lucide-react'

// Environment data points
const environmentalData = [
  {
    id: 1,
    type: 'wildfire',
    location: 'Amazon Basin, Brazil',
    coordinates: [-62.2159, -3.4653],
    severity: 'high',
    temperature: '35°C',
    description: 'Large wildfire detected in protected rainforest area',
    time: '2 hours ago'
  },
  {
    id: 2,
    type: 'coral-bleaching',
    location: 'Great Barrier Reef, Australia',
    coordinates: [145.7781, -16.2839],
    severity: 'critical',
    temperature: '29°C',
    description: 'Severe coral bleaching event ongoing',
    time: '1 day ago'
  },
  {
    id: 3,
    type: 'pollution',
    location: 'Pacific Ocean Garbage Patch',
    coordinates: [-140.0, 35.0],
    severity: 'high',
    temperature: '22°C',
    description: 'High plastic concentration detected',
    time: '3 days ago'
  },
  {
    id: 4,
    type: 'deforestation',
    location: 'Congo Basin, DRC',
    coordinates: [25.0, 0.0],
    severity: 'medium',
    temperature: '28°C',
    description: 'Illegal logging activity detected',
    time: '5 hours ago'
  },
  {
    id: 5,
    type: 'air-quality',
    location: 'New Delhi, India',
    coordinates: [77.1025, 28.7041],
    severity: 'high',
    temperature: '32°C',
    description: 'Air quality index exceeds safe levels',
    time: '1 hour ago'
  },
  {
    id: 6,
    type: 'ice-melt',
    location: 'Arctic Ocean',
    coordinates: [0.0, 85.0],
    severity: 'critical',
    temperature: '-2°C',
    description: 'Rapid ice sheet melting observed',
    time: '6 hours ago'
  }
]

const typeConfig = {
  'wildfire': { icon: '🔥', color: '#ef4444', bgColor: 'bg-red-500' },
  'coral-bleaching': { icon: '🪸', color: '#f97316', bgColor: 'bg-orange-500' },
  'pollution': { icon: '🏭', color: '#8b5cf6', bgColor: 'bg-purple-500' },
  'deforestation': { icon: '🌳', color: '#eab308', bgColor: 'bg-yellow-500' },
  'air-quality': { icon: '💨', color: '#6b7280', bgColor: 'bg-gray-500' },
  'ice-melt': { icon: '🧊', color: '#06b6d4', bgColor: 'bg-cyan-500' }
}

interface FallbackMapProps {
  height?: string
  showControls?: boolean
}

export default function FallbackMap({ height = '600px', showControls = true }: FallbackMapProps) {
  const [selectedPoint, setSelectedPoint] = useState<any>(null)
  const [selectedLayer, setSelectedLayer] = useState('all')
  const [mapboxToken, setMapboxToken] = useState<string | null>(null)

  useEffect(() => {
    setMapboxToken(process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || null)
  }, [])

  // Filter data based on selected layer
  const filteredData = selectedLayer === 'all' 
    ? environmentalData 
    : environmentalData.filter(point => point.type === selectedLayer)

  if (!mapboxToken) {
    return (
      <div className="relative w-full h-[600px]">
        {/* Static Map Placeholder with interactive overlay */}
        <div className="w-full h-full bg-gradient-to-br from-blue-900/40 to-green-900/40 rounded-lg border border-gray-600/20 relative overflow-hidden">
          {/* World Map SVG Background */}
          <div className="absolute inset-0 opacity-30">
            <svg viewBox="0 0 1000 500" className="w-full h-full">
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#328CC1" strokeWidth="0.5" opacity="0.5"/>
                </pattern>
                <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e40af" stopOpacity="0.7"/>
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.5"/>
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.3"/>
                </linearGradient>
                <linearGradient id="landGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#166534" stopOpacity="0.9"/>
                  <stop offset="50%" stopColor="#22c55e" stopOpacity="0.7"/>
                  <stop offset="100%" stopColor="#86efac" stopOpacity="0.5"/>
                </linearGradient>
                <radialGradient id="hotspotGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.6"/>
                  <stop offset="70%" stopColor="#f97316" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1"/>
                </radialGradient>
                <radialGradient id="coldspotGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6"/>
                  <stop offset="70%" stopColor="#0ea5e9" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1"/>
                </radialGradient>
              </defs>
              
              {/* Ocean background with gradient */}
              <rect width="100%" height="100%" fill="url(#oceanGradient)"/>
              <rect width="100%" height="100%" fill="url(#grid)"/>
              
              {/* Simplified world map continents with colorful gradients */}
              {/* North America */}
              <path d="M150,100 Q200,80 280,90 L320,120 Q340,140 350,180 L320,220 L280,200 Q220,180 180,190 L150,160 Z" fill="url(#landGradient)" opacity="0.8" stroke="#22c55e" strokeWidth="1"/>
              
              {/* Europe/Asia */}
              <path d="M400,90 Q450,70 520,80 L580,90 Q620,110 650,140 L680,170 L650,200 L620,220 L580,210 L540,190 Q480,180 450,190 L420,170 Q400,130 400,90 Z" fill="url(#landGradient)" opacity="0.8" stroke="#22c55e" strokeWidth="1"/>
              
              {/* Africa/South America */}
              <path d="M200,220 Q280,200 380,220 L420,250 Q440,280 430,320 L400,350 Q360,370 320,360 L280,340 Q240,320 220,300 L200,270 Q190,240 200,220 Z" fill="url(#landGradient)" opacity="0.8" stroke="#22c55e" strokeWidth="1"/>
              
              {/* Australia */}
              <path d="M600,320 Q650,310 700,320 L730,340 L720,360 Q690,370 660,365 L630,350 Q600,340 600,320 Z" fill="url(#landGradient)" opacity="0.8" stroke="#22c55e" strokeWidth="1"/>
              
              {/* Climate zones overlays */}
              {/* Tropical hot zones */}
              <ellipse cx="300" cy="250" rx="80" ry="30" fill="url(#hotspotGradient)" opacity="0.4"/>
              <ellipse cx="500" cy="260" rx="60" ry="25" fill="url(#hotspotGradient)" opacity="0.4"/>
              
              {/* Arctic cold zones */}
              <ellipse cx="300" cy="70" rx="100" ry="20" fill="url(#coldspotGradient)" opacity="0.5"/>
              <ellipse cx="500" cy="80" rx="120" ry="25" fill="url(#coldspotGradient)" opacity="0.5"/>
              
              {/* Ocean currents */}
              <path d="M100,200 Q200,180 300,200 Q400,220 500,200 Q600,180 700,200" fill="none" stroke="#06b6d4" strokeWidth="2" opacity="0.6" strokeDasharray="5,5"/>
              <path d="M150,300 Q250,280 350,300 Q450,320 550,300" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.6" strokeDasharray="3,3"/>
              
              {/* Pollution zones */}
              <ellipse cx="200" cy="170" rx="40" ry="20" fill="#8b5cf6" opacity="0.3"/>
              <ellipse cx="500" cy="160" rx="35" ry="18" fill="#8b5cf6" opacity="0.3"/>
              <ellipse cx="600" cy="200" rx="45" ry="22" fill="#8b5cf6" opacity="0.3"/>
            </svg>
          </div>

          {/* Environmental Data Points */}
          {filteredData.map((point, index) => {
            const config = typeConfig[point.type as keyof typeof typeConfig]
            // Convert coordinates to screen position (simplified)
            const x = ((point.coordinates[0] + 180) / 360) * 100
            const y = ((90 - point.coordinates[1]) / 180) * 100
            
            return (
              <div
                key={point.id}
                className={`absolute w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-all duration-200 flex items-center justify-center text-sm z-10 ${
                  point.severity === 'critical' ? 'bg-red-600 animate-pulse' :
                  point.severity === 'high' ? 'bg-orange-600' :
                  point.severity === 'medium' ? 'bg-yellow-600' :
                  'bg-green-600'
                }`}
                onClick={() => setSelectedPoint(selectedPoint?.id === point.id ? null : point)}
                title={point.location}
              >
                {config?.icon || '📍'}
              </div>
            )
          })}

          {/* Info overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center bg-black/40 backdrop-blur-sm rounded-lg p-6 border border-[#328CC1]/20">
              <Globe className="w-12 h-12 text-[#328CC1] mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-[#F6F6F6] mb-2">
                Interactive Environmental Map
              </h3>
              <p className="text-sm text-gray-300">
                Click on the data points to view environmental alerts
              </p>
            </div>
          </div>

          {/* Selected Point Popup */}
          {selectedPoint && (
            <div className="absolute top-4 left-4 right-4 z-20">
              <Card className="bg-black/90 backdrop-blur-md border-[#328CC1]/40">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white text-sm">{selectedPoint.location}</h3>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        className={`text-xs ${
                          selectedPoint.severity === 'critical' ? 'bg-red-500/20 text-red-400 border-red-500/40' :
                          selectedPoint.severity === 'high' ? 'bg-orange-500/20 text-orange-400 border-orange-500/40' :
                          selectedPoint.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40' :
                          'bg-green-500/20 text-green-400 border-green-500/40'
                        }`}
                      >
                        {selectedPoint.severity.toUpperCase()}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0 text-gray-400 hover:text-white"
                        onClick={() => setSelectedPoint(null)}
                      >
                        ×
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 mb-2">{selectedPoint.description}</p>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center text-blue-400">
                      <Thermometer className="w-3 h-3 mr-1" />
                      {selectedPoint.temperature}
                    </div>
                    <span className="text-gray-400">{selectedPoint.time}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Layer Controls */}
        {showControls && (
          <Card className="absolute top-4 left-4 w-64 bg-black/80 backdrop-blur-md border-white/20 z-10">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-sm flex items-center">
                <Activity className="w-4 h-4 mr-2" />
                Environmental Layers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                size="sm"
                variant={selectedLayer === 'all' ? 'default' : 'ghost'}
                className={`w-full justify-start text-xs ${
                  selectedLayer === 'all' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
                onClick={() => setSelectedLayer('all')}
              >
                All Layers ({environmentalData.length})
              </Button>
              {Object.entries(typeConfig).map(([type, config]) => {
                const count = environmentalData.filter(p => p.type === type).length
                return (
                  <Button
                    key={type}
                    size="sm"
                    variant={selectedLayer === type ? 'default' : 'ghost'}
                    className={`w-full justify-start text-xs ${
                      selectedLayer === type 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                    onClick={() => setSelectedLayer(type)}
                  >
                    <span className="mr-2">{config.icon}</span>
                    {type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} ({count})
                  </Button>
                )
              })}
            </CardContent>
          </Card>
        )}

        {/* Stats Panel */}
        {showControls && (
          <Card className="absolute top-4 right-4 w-56 bg-black/80 backdrop-blur-md border-white/20 z-10">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-sm">Real-time Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-white text-xs space-y-1">
                <div className="flex justify-between">
                  <span>Total Alerts:</span>
                  <span className="text-red-400">{filteredData.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Critical:</span>
                  <span className="text-red-400">
                    {filteredData.filter(p => p.severity === 'critical').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>High:</span>
                  <span className="text-orange-400">
                    {filteredData.filter(p => p.severity === 'high').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Medium:</span>
                  <span className="text-yellow-400">
                    {filteredData.filter(p => p.severity === 'medium').length}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Map Legend */}
        <Card className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md border-white/20 z-10">
          <CardContent className="p-3">
            <div className="text-white text-xs space-y-2">
              <h4 className="font-semibold mb-2">Severity Levels</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-red-600"></div>
                  <span>Critical</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-orange-600"></div>
                  <span>High</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-yellow-600"></div>
                  <span>Medium</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                  <span>Low</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // If Mapbox token is available, render an embedded Mapbox map
  return (
    <div className="relative w-full h-[600px]">
      <iframe
        src="/mapbox-environmental-map.html"
        className="w-full h-full rounded-lg border border-gray-600/20"
        title="Mapbox Environmental Monitor"
        allow="geolocation"
      />
      
      {/* Overlay controls */}
      {showControls && (
        <>
          {/* Layer Controls */}
          <Card className="absolute top-4 left-4 w-64 bg-black/90 backdrop-blur-md border-white/20 z-10">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-sm flex items-center">
                <Satellite className="w-4 h-4 mr-2" />
                Mapbox Integration Active
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-white text-xs space-y-1">
                <p>✅ Mapbox API Connected</p>
                <p>🌍 Interactive Navigation</p>
                <p>📍 Real-time Data Points</p>
                <p>🎚️ Advanced Layer Controls</p>
                <p>🔍 Click markers for details</p>
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card className="absolute bottom-4 right-4 bg-black/90 backdrop-blur-md border-white/20 z-10">
            <CardContent className="p-3">
              <div className="text-white text-xs">
                <h4 className="font-semibold mb-1">Map Controls</h4>
                <p>• Drag to pan • Scroll to zoom</p>
                <p>• Click markers for environmental data</p>
                <p>• Use controls in top-right corner</p>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
