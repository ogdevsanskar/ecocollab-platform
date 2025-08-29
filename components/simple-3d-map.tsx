"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Layers,
  TreePine,
  Waves,
  Factory,
  Wind,
  Flame,
  Play,
  Pause,
  RotateCcw,
} from 'lucide-react'

// Helper function to convert hex colors to Tailwind classes
const getColorClass = (color: string): string => {
  const colorMap: Record<string, string> = {
    '#22c55e': 'bg-green-500',
    '#3b82f6': 'bg-blue-500', 
    '#f59e0b': 'bg-amber-500',
    '#ef4444': 'bg-red-500',
    '#8b5cf6': 'bg-violet-500',
    '#06b6d4': 'bg-cyan-500',
  }
  return colorMap[color] || 'bg-gray-500'
}

interface LayerData {
  id: string
  position: [number, number]
  value: number
  timestamp: number
  type: string
  [key: string]: any
}

interface LayerConfig {
  id: string
  name: string
  icon: React.ComponentType<any>
  color: string
  enabled: boolean
  data: LayerData[]
}

export default function Advanced3DMap() {
  const [layers, setLayers] = useState<LayerConfig[]>([
    {
      id: 'deforestation',
      name: 'Deforestation',
      icon: TreePine,
      color: '#8B4513',
      enabled: true,
      data: [],
    },
    {
      id: 'coral-bleaching',
      name: 'Coral Bleaching',
      icon: Waves,
      color: '#FF6347',
      enabled: true,
      data: [],
    },
    {
      id: 'plastic-waste',
      name: 'Plastic Waste',
      icon: Factory,
      color: '#FFA500',
      enabled: true,
      data: [],
    },
    {
      id: 'air-quality',
      name: 'Air Quality',
      icon: Wind,
      color: '#800080',
      enabled: true,
      data: [],
    },
    {
      id: 'ghg-emissions',
      name: 'GHG Emissions',
      icon: Flame,
      color: '#DC143C',
      enabled: true,
      data: [],
    },
  ])

  const [isAnimating, setIsAnimating] = useState(false)
  const [selectedLayer, setSelectedLayer] = useState('all')

  const toggleLayer = (layerId: string) => {
    setLayers(prev => 
      prev.map(layer => 
        layer.id === layerId 
          ? { ...layer, enabled: !layer.enabled }
          : layer
      )
    )
  }

  return (
    <div className="relative w-full h-full">
      {/* 3D Earth Background */}
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://my.spline.design/realisticearthwithdayandnightcycle-JCAdahmg8v0ZFstYA2pfle6G/"
          frameBorder="0"
          width="100%"
          height="100%"
          className="w-full h-full pointer-events-none"
          title="3D Earth Background"
        />
      </div>

      {/* Control Panel */}
      <Card className="absolute top-4 left-4 w-80 z-10 bg-black/80 backdrop-blur-md border-white/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-white flex items-center gap-2">
            <Layers className="w-5 h-5" />
            Environmental Layers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs value={selectedLayer} onValueChange={setSelectedLayer} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-white/10">
              <TabsTrigger value="all" className="text-white data-[state=active]:bg-white/20">All</TabsTrigger>
              <TabsTrigger value="single" className="text-white data-[state=active]:bg-white/20">Single</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="space-y-3 mt-4">
              {layers.map(layer => {
                const IconComponent = layer.icon
                return (
                  <div key={layer.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={layer.enabled}
                          onCheckedChange={() => toggleLayer(layer.id)}
                          className="data-[state=checked]:bg-blue-600"
                        />
                        <IconComponent className="w-4 h-4 text-white" />
                        <Label className="text-white text-sm">{layer.name}</Label>
                      </div>
                      <Badge 
                        variant="outline" 
                        className="text-xs border-white/20 text-white"
                        style={{ backgroundColor: `${layer.color}20` }}
                      >
                        {layer.data.length}
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Time Control Panel */}
      <Card className="absolute bottom-4 left-4 right-4 z-10 bg-black/80 backdrop-blur-md border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={isAnimating ? "destructive" : "default"}
                onClick={() => setIsAnimating(!isAnimating)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isAnimating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isAnimating ? 'Pause' : 'Play'}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setIsAnimating(false)}
                className="border-white/20 text-white hover:bg-white/10"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            </div>
            
            <div className="flex-1">
              <Label className="text-white text-sm mb-2 block">
                Environmental Data Timeline (Last 12 months)
              </Label>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className={`bg-blue-600 h-2 rounded-full transition-all duration-1000 ${
                    isAnimating ? 'w-full' : 'w-1/2'
                  }`}
                />
              </div>
            </div>
            
            <div className="text-white text-sm">
              <div className="text-xs text-gray-300">
                {isAnimating ? 'Animating...' : 'Static View'}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Layer Legend */}
      <Card className="absolute top-4 right-4 w-64 z-10 bg-black/80 backdrop-blur-md border-white/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-sm">Active Layers</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {layers.filter(layer => layer.enabled).map(layer => {
            const IconComponent = layer.icon
            return (
              <div key={layer.id} className="flex items-center gap-2 text-xs text-white">
                <div 
                  className={`w-3 h-3 rounded-full ${getColorClass(layer.color)}`}
                />
                <IconComponent className="w-3 h-3" />
                <span>{layer.name}</span>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Statistics Panel */}
      <Card className="absolute top-20 right-4 w-64 z-10 bg-black/80 backdrop-blur-md border-white/20 mt-4">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-sm">Global Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-white text-xs">
            <div className="flex justify-between">
              <span>Deforestation Events:</span>
              <span className="text-red-400">2,456</span>
            </div>
            <div className="flex justify-between">
              <span>Coral Bleaching Sites:</span>
              <span className="text-orange-400">1,823</span>
            </div>
            <div className="flex justify-between">
              <span>Pollution Reports:</span>
              <span className="text-yellow-400">5,789</span>
            </div>
            <div className="flex justify-between">
              <span>Air Quality Alerts:</span>
              <span className="text-purple-400">3,456</span>
            </div>
            <div className="flex justify-between">
              <span>Emission Sources:</span>
              <span className="text-red-500">8,901</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Panel */}
      <Card className="absolute bottom-20 right-4 w-80 z-10 bg-black/80 backdrop-blur-md border-white/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-white text-sm">Real-time Environmental Monitoring</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-white text-xs space-y-2">
            <p>This interactive 3D map displays real-time environmental data from multiple sources:</p>
            <ul className="space-y-1 text-gray-300">
              <li>• Satellite imagery for deforestation tracking</li>
              <li>• Ocean temperature data for coral bleaching</li>
              <li>• Crowdsourced pollution reports</li>
              <li>• Air quality monitoring stations</li>
              <li>• Industrial emission tracking</li>
            </ul>
            <p className="text-blue-400">Use the controls to filter layers and view historical data.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
