"use client"

import React, { useState, useMemo, useCallback } from 'react'
import Map, { Marker, Popup, Source, Layer } from 'react-map-gl/mapbox'
import type { MapRef, ViewState } from 'react-map-gl/mapbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  MapPin, AlertTriangle, Thermometer, Droplets, 
  Wind, TreePine, Fish, Zap, Activity 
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

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical': return '#dc2626'
    case 'high': return '#ea580c'
    case 'medium': return '#ca8a04'
    case 'low': return '#16a34a'
    default: return '#6b7280'
  }
}

interface InteractiveMapProps {
  height?: string
  showControls?: boolean
}

export default function InteractiveMap({ height = '600px', showControls = true }: InteractiveMapProps) {
  const [viewState, setViewState] = useState<ViewState>({
    longitude: 0,
    latitude: 20,
    zoom: 2,
    bearing: 0,
    pitch: 0,
    padding: { top: 0, bottom: 0, left: 0, right: 0 }
  })

  const [selectedPoint, setSelectedPoint] = useState<any>(null)
  const [selectedLayer, setSelectedLayer] = useState('all')

  // Filter data based on selected layer
  const filteredData = useMemo(() => {
    if (selectedLayer === 'all') return environmentalData
    return environmentalData.filter(point => point.type === selectedLayer)
  }, [selectedLayer])

  // Create heatmap data
  const heatmapData = useMemo(() => {
    return {
      type: 'FeatureCollection' as const,
      features: filteredData.map(point => ({
        type: 'Feature' as const,
        properties: {
          weight: point.severity === 'critical' ? 1 : point.severity === 'high' ? 0.8 : 0.5
        },
        geometry: {
          type: 'Point' as const,
          coordinates: point.coordinates
        }
      }))
    }
  }, [filteredData])

  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN

  if (!mapboxToken) {
    return (
      <div className="flex items-center justify-center h-[600px] bg-gray-900 rounded-lg">
        <div className="text-center text-gray-400">
          <MapPin className="w-16 h-16 mx-auto mb-4" />
          <p>Mapbox token not configured</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-[600px]">
      <Map
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        mapboxAccessToken={mapboxToken}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        interactiveLayerIds={[]}
      >
        {/* Heatmap Layer */}
        <Source id="environmental-heatmap" type="geojson" data={heatmapData}>
          <Layer
            id="heatmap"
            type="heatmap"
            paint={{
              'heatmap-weight': ['get', 'weight'],
              'heatmap-intensity': [
                'interpolate',
                ['linear'],
                ['zoom'],
                1, 1,
                9, 3
              ],
              'heatmap-color': [
                'interpolate',
                ['linear'],
                ['heatmap-density'],
                0, 'rgba(33,102,172,0)',
                0.2, 'rgb(103,169,207)',
                0.4, 'rgb(209,229,240)',
                0.6, 'rgb(253,219,199)',
                0.8, 'rgb(239,138,98)',
                1, 'rgb(178,24,43)'
              ],
              'heatmap-radius': [
                'interpolate',
                ['linear'],
                ['zoom'],
                1, 20,
                9, 30
              ],
              'heatmap-opacity': [
                'interpolate',
                ['linear'],
                ['zoom'],
                5, 0.8,
                9, 0.6
              ]
            }}
          />
        </Source>

        {/* Environmental Data Markers */}
        {filteredData.map((point) => {
          const config = typeConfig[point.type as keyof typeof typeConfig]
          return (
            <Marker
              key={point.id}
              longitude={point.coordinates[0]}
              latitude={point.coordinates[1]}
              anchor="bottom"
              onClick={(e) => {
                e.originalEvent.stopPropagation()
                setSelectedPoint(point)
              }}
            >
              <div 
                className={`w-8 h-8 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform flex items-center justify-center text-lg ${
                  point.severity === 'critical' ? 'bg-red-600' :
                  point.severity === 'high' ? 'bg-orange-600' :
                  point.severity === 'medium' ? 'bg-yellow-600' :
                  'bg-green-600'
                }`}
              >
                {config?.icon || '📍'}
              </div>
            </Marker>
          )
        })}

        {/* Popup for selected point */}
        {selectedPoint && (
          <Popup
            longitude={selectedPoint.coordinates[0]}
            latitude={selectedPoint.coordinates[1]}
            anchor="top"
            onClose={() => setSelectedPoint(null)}
            closeOnClick={false}
            className="max-w-sm"
          >
            <div className="p-3 bg-gray-900 text-white rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm">{selectedPoint.location}</h3>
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
              </div>
              <p className="text-xs text-gray-300 mb-2">{selectedPoint.description}</p>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center">
                  <Thermometer className="w-3 h-3 mr-1" />
                  {selectedPoint.temperature}
                </div>
                <span className="text-gray-400">{selectedPoint.time}</span>
              </div>
            </div>
          </Popup>
        )}
      </Map>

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

      {/* Map Legend */}
      {showControls && (
        <Card className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md border-white/20 z-10">
          <CardContent className="p-3">
            <div className="text-white text-xs space-y-2">
              <h4 className="font-semibold mb-2">Severity Levels</h4>
              <div className="flex items-center space-x-4">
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
    </div>
  )
}
