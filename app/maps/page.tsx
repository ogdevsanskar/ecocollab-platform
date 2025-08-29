"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import InteractiveMap from '@/components/interactive-map'
import FallbackMap from '@/components/fallback-map'
import {
  MapPin,
  AlertTriangle,
  Thermometer,
  Droplets,
  Wind,
  TreePine,
  Fish,
  Zap,
  Globe,
  Satellite,
  TrendingUp,
  TrendingDown,
  Activity
} from 'lucide-react'

export default function MapsPage() {
  const [selectedLayer, setSelectedLayer] = useState('temperature')
  const [selectedRegion, setSelectedRegion] = useState(null)

  const environmentalData = {
    alerts: [
      {
        id: 1,
        type: 'wildfire',
        location: 'Amazon Basin, Brazil',
        severity: 'high',
        description: 'Large wildfire detected in protected rainforest area',
        coordinates: [-3.4653, -62.2159],
        time: '2 hours ago'
      },
      {
        id: 2,
        type: 'temperature',
        location: 'Arctic Ocean',
        severity: 'medium',
        description: 'Unusual temperature spike recorded',
        coordinates: [85.0, 0.0],
        time: '6 hours ago'
      },
      {
        id: 3,
        type: 'pollution',
        location: 'Pacific Ocean',
        severity: 'high',
        description: 'High plastic concentration detected',
        coordinates: [25.0, -140.0],
        time: '1 day ago'
      }
    ],
    regions: [
      {
        name: 'Amazon Rainforest',
        type: 'Forest',
        temperature: '26.5°C',
        humidity: '84%',
        airQuality: 'Good',
        deforestation: '-2.3%',
        status: 'at-risk'
      },
      {
        name: 'Great Barrier Reef',
        type: 'Marine',
        temperature: '24.8°C',
        pH: '8.1',
        coralHealth: '67%',
        bleaching: 'Moderate',
        status: 'critical'
      },
      {
        name: 'Sahara Desert',
        type: 'Desert',
        temperature: '42.1°C',
        humidity: '12%',
        sandstorm: 'None',
        expansion: '+0.8%',
        status: 'stable'
      }
    ]
  }

  const mapLayers = [
    { id: 'temperature', name: 'Temperature', icon: Thermometer, color: 'red' },
    { id: 'precipitation', name: 'Precipitation', icon: Droplets, color: 'blue' },
    { id: 'air-quality', name: 'Air Quality', icon: Wind, color: 'green' },
    { id: 'deforestation', name: 'Deforestation', icon: TreePine, color: 'orange' },
    { id: 'ocean-health', name: 'Ocean Health', icon: Fish, color: 'cyan' },
    { id: 'energy', name: 'Renewable Energy', icon: Zap, color: 'yellow' }
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/40'
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40'
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/40'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/40'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-400'
      case 'at-risk': return 'text-yellow-400'
      case 'stable': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1426]">
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-[#F6F6F6] mb-4">Environmental Maps & Monitoring</h1>
            <p className="text-lg text-gray-300">
              Real-time environmental data visualization and monitoring system
            </p>
          </div>
          <Link href="/maps/fullscreen">
            <Button className="bg-[#328CC1] hover:bg-[#328CC1]/80 text-white">
              <Satellite className="w-4 h-4 mr-2" />
              Full Screen Map
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Map Controls */}
          <div className="lg:col-span-1">
            <Card className="bg-[#1a2332] border-[#328CC1]/20 mb-6">
              <CardHeader>
                <CardTitle className="text-[#F6F6F6] flex items-center">
                  <Globe className="w-5 h-5 mr-2 text-[#328CC1]" />
                  Map Layers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {mapLayers.map((layer) => {
                  const IconComponent = layer.icon
                  return (
                    <Button
                      key={layer.id}
                      variant={selectedLayer === layer.id ? "default" : "ghost"}
                      className={`w-full justify-start ${
                        selectedLayer === layer.id 
                          ? 'bg-[#328CC1] text-white' 
                          : 'text-gray-300 hover:text-[#F6F6F6] hover:bg-[#328CC1]/20'
                      }`}
                      onClick={() => setSelectedLayer(layer.id)}
                    >
                      <IconComponent className="w-4 h-4 mr-2" />
                      {layer.name}
                    </Button>
                  )
                })}
              </CardContent>
            </Card>

            {/* Environmental Alerts */}
            <Card className="bg-[#1a2332] border-[#328CC1]/20">
              <CardHeader>
                <CardTitle className="text-[#F6F6F6] flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-yellow-400" />
                  Active Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {environmentalData.alerts.map((alert) => (
                  <div key={alert.id} className="p-3 rounded-lg border border-gray-600/30 bg-gray-800/30">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={getSeverityColor(alert.severity)}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-gray-400">{alert.time}</span>
                    </div>
                    <h4 className="font-semibold text-[#F6F6F6] mb-1">{alert.location}</h4>
                    <p className="text-sm text-gray-300">{alert.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Map Area */}
          <div className="lg:col-span-3">
            <Card className="bg-[#1a2332] border-[#328CC1]/20 h-[600px]">
              <CardHeader>
                <CardTitle className="text-[#F6F6F6] flex items-center justify-between">
                  <div className="flex items-center">
                    <Satellite className="w-5 h-5 mr-2 text-[#328CC1]" />
                    Global Environmental Monitor
                  </div>
                  <Badge className="bg-[#145214]/20 text-[#145214] border-[#145214]/40">
                    Live Data
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="h-full p-0">
                <div className="w-full h-[520px] rounded-lg overflow-hidden">
                  <FallbackMap height="520px" showControls={false} />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Environmental Data Cards */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-[#F6F6F6] mb-6">Regional Environmental Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {environmentalData.regions.map((region, index) => (
              <Card key={index} className="bg-[#1a2332] border-[#328CC1]/20">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center justify-between">
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2 text-[#328CC1]" />
                      {region.name}
                    </div>
                    <Badge className={`${getStatusColor(region.status)} border-current`}>
                      {region.status}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Type:</span>
                    <span className="text-[#F6F6F6]">{region.type}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">Temperature:</span>
                    <span className="text-[#F6F6F6] flex items-center">
                      <Thermometer className="w-4 h-4 mr-1" />
                      {region.temperature}
                    </span>
                  </div>
                  {region.humidity && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-300">Humidity:</span>
                      <span className="text-[#F6F6F6] flex items-center">
                        <Droplets className="w-4 h-4 mr-1" />
                        {region.humidity}
                      </span>
                    </div>
                  )}
                  {region.deforestation && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-300">Deforestation:</span>
                      <span className="text-red-400 flex items-center">
                        <TrendingDown className="w-4 h-4 mr-1" />
                        {region.deforestation}
                      </span>
                    </div>
                  )}
                  {region.coralHealth && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-300">Coral Health:</span>
                      <span className="text-[#F6F6F6] flex items-center">
                        <Activity className="w-4 h-4 mr-1" />
                        {region.coralHealth}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
