"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Alert,
  AlertDescription,
} from "@/components/ui/alert"
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  User,
  MapPin,
  Wind,
  Thermometer,
  Droplets,
  Flame,
  TreePine,
  Fish,
  X,
  Play,
  Pause
} from "lucide-react"

interface EnvironmentalAlert {
  id: string
  title: string
  description: string
  type: 'air_quality' | 'temperature' | 'water_quality' | 'wildfire' | 'deforestation' | 'wildlife' | 'severe_weather'
  severity: 'low' | 'medium' | 'high' | 'critical'
  location: string
  coordinates?: { lat: number; lng: number }
  timestamp: string
  status: 'active' | 'acknowledged' | 'resolved' | 'escalated'
  autoActions: string[]
  suggestedActions: string[]
  source: string
  affectedArea?: string
  estimatedImpact?: number
}

const initialAlerts: EnvironmentalAlert[] = [
  {
    id: "ALT-001",
    title: "High PM2.5 Levels Detected",
    description: "Air quality sensors are reporting PM2.5 levels above 150 µg/m³ in downtown area. Immediate health warnings recommended.",
    type: "air_quality",
    severity: "high",
    location: "Downtown Commercial District",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    status: "active",
    autoActions: [
      "Activated air quality alert system",
      "Notified local health authorities",
      "Updated real-time air quality displays"
    ],
    suggestedActions: [
      "Issue public health advisory",
      "Recommend indoor activities for sensitive groups",
      "Investigate pollution sources",
      "Deploy mobile air quality units"
    ],
    source: "Environmental Monitoring Network",
    affectedArea: "15 km²",
    estimatedImpact: 45000
  },
  {
    id: "ALT-002",
    title: "Wildfire Risk Elevated",
    description: "Extreme weather conditions with low humidity (12%) and high winds (35 mph) creating critical fire danger.",
    type: "wildfire",
    severity: "critical",
    location: "Northern Forest Reserve",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    status: "active",
    autoActions: [
      "Activated fire weather warning system",
      "Deployed additional fire suppression resources",
      "Initiated evacuation staging protocols"
    ],
    suggestedActions: [
      "Implement fire restrictions immediately",
      "Evacuate high-risk areas",
      "Position emergency response teams",
      "Coordinate with firefighting aircraft"
    ],
    source: "Fire Weather Monitoring System",
    affectedArea: "120 km²",
    estimatedImpact: 8500
  },
  {
    id: "ALT-003",
    title: "Water Temperature Anomaly",
    description: "Lake water temperature 4°C above seasonal average, indicating potential ecological stress.",
    type: "water_quality",
    severity: "medium",
    location: "Crystal Lake Ecosystem",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: "acknowledged",
    autoActions: [
      "Initiated enhanced water quality monitoring",
      "Alerted marine biology research teams",
      "Activated ecosystem protection protocols"
    ],
    suggestedActions: [
      "Conduct emergency fish population survey",
      "Test for algae bloom indicators",
      "Investigate heat sources",
      "Implement water management measures"
    ],
    source: "Aquatic Monitoring Network",
    affectedArea: "25 km²",
    estimatedImpact: 12000
  },
  {
    id: "ALT-004",
    title: "Illegal Deforestation Detected",
    description: "Satellite imagery shows 15 hectares of protected forest cleared in the past 48 hours.",
    type: "deforestation",
    severity: "high",
    location: "Protected Rainforest Zone B",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    status: "escalated",
    autoActions: [
      "Notified forest protection authorities",
      "Dispatched drone surveillance units",
      "Activated satellite monitoring protocols"
    ],
    suggestedActions: [
      "Deploy rapid response team",
      "Coordinate with law enforcement",
      "Document evidence for legal action",
      "Implement emergency habitat protection"
    ],
    source: "Satellite Forest Monitoring",
    affectedArea: "15 hectares",
    estimatedImpact: 500
  }
]

export const AlertManagementSystem = () => {
  const [alerts, setAlerts] = useState<EnvironmentalAlert[]>(initialAlerts)
  const [filter, setFilter] = useState<'all' | 'active' | 'acknowledged' | 'resolved'>('all')
  const [isAutoResponseEnabled, setIsAutoResponseEnabled] = useState(true)

  // Simulate real-time alerts
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance every 10 seconds
        const newAlert = generateRandomAlert()
        setAlerts(prev => [newAlert, ...prev])
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const generateRandomAlert = (): EnvironmentalAlert => {
    const types: EnvironmentalAlert['type'][] = ['air_quality', 'temperature', 'water_quality', 'wildfire', 'deforestation', 'wildlife', 'severe_weather']
    const severities: EnvironmentalAlert['severity'][] = ['low', 'medium', 'high', 'critical']
    const locations = ['River Basin Alpha', 'Urban Zone C', 'Forest Sector 7', 'Coastal Area East', 'Mountain Region', 'Wetland Preserve']
    
    const type = types[Math.floor(Math.random() * types.length)]
    const severity = severities[Math.floor(Math.random() * severities.length)]
    const location = locations[Math.floor(Math.random() * locations.length)]

    return {
      id: `ALT-${Date.now()}`,
      title: `${type.replace('_', ' ').toUpperCase()} Alert`,
      description: `Automated monitoring system detected ${severity} level ${type.replace('_', ' ')} anomaly requiring attention.`,
      type,
      severity,
      location,
      timestamp: new Date().toISOString(),
      status: 'active',
      autoActions: ['System alert triggered', 'Monitoring enhanced', 'Stakeholders notified'],
      suggestedActions: ['Investigate immediately', 'Deploy response team', 'Monitor situation'],
      source: 'Automated Monitoring System',
      affectedArea: `${Math.floor(Math.random() * 50 + 5)} km²`,
      estimatedImpact: Math.floor(Math.random() * 20000 + 1000)
    }
  }

  const getAlertIcon = (type: EnvironmentalAlert['type']) => {
    switch (type) {
      case 'air_quality': return <Wind className="w-4 h-4" />
      case 'temperature': return <Thermometer className="w-4 h-4" />
      case 'water_quality': return <Droplets className="w-4 h-4" />
      case 'wildfire': return <Flame className="w-4 h-4" />
      case 'deforestation': return <TreePine className="w-4 h-4" />
      case 'wildlife': return <Fish className="w-4 h-4" />
      case 'severe_weather': return <Wind className="w-4 h-4" />
      default: return <AlertTriangle className="w-4 h-4" />
    }
  }

  const getSeverityColor = (severity: EnvironmentalAlert['severity']) => {
    switch (severity) {
      case 'low': return 'bg-green-500'
      case 'medium': return 'bg-yellow-500'
      case 'high': return 'bg-orange-500'
      case 'critical': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusColor = (status: EnvironmentalAlert['status']) => {
    switch (status) {
      case 'active': return 'bg-red-600'
      case 'acknowledged': return 'bg-yellow-600'
      case 'resolved': return 'bg-green-600'
      case 'escalated': return 'bg-purple-600'
      default: return 'bg-gray-600'
    }
  }

  const handleTakeAction = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: 'acknowledged' as const }
        : alert
    ))
  }

  const handleResolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: 'resolved' as const }
        : alert
    ))
  }

  const handleEscalateAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: 'escalated' as const }
        : alert
    ))
  }

  const filteredAlerts = alerts.filter(alert => 
    filter === 'all' || alert.status === filter
  )

  const activeAlertsCount = alerts.filter(alert => alert.status === 'active').length
  const criticalAlertsCount = alerts.filter(alert => alert.severity === 'critical' && alert.status === 'active').length

  return (
    <div className="space-y-6">
      {/* Alert Dashboard Header */}
      <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-[#328CC1]" />
              <span>Environmental Alert Management</span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-red-600 text-white">
                {activeAlertsCount} Active
              </Badge>
              {criticalAlertsCount > 0 && (
                <Badge className="bg-red-500 text-white animate-pulse">
                  {criticalAlertsCount} Critical
                </Badge>
              )}
            </div>
          </CardTitle>
          <CardDescription>
            Real-time environmental monitoring and automated response system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#328CC1]' : 'border-[#328CC1]/40 bg-transparent'}
              >
                All ({alerts.length})
              </Button>
              <Button
                variant={filter === 'active' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('active')}
                className={filter === 'active' ? 'bg-[#328CC1]' : 'border-[#328CC1]/40 bg-transparent'}
              >
                Active ({alerts.filter(a => a.status === 'active').length})
              </Button>
              <Button
                variant={filter === 'acknowledged' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('acknowledged')}
                className={filter === 'acknowledged' ? 'bg-[#328CC1]' : 'border-[#328CC1]/40 bg-transparent'}
              >
                In Progress ({alerts.filter(a => a.status === 'acknowledged').length})
              </Button>
              <Button
                variant={filter === 'resolved' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('resolved')}
                className={filter === 'resolved' ? 'bg-[#328CC1]' : 'border-[#328CC1]/40 bg-transparent'}
              >
                Resolved ({alerts.filter(a => a.status === 'resolved').length})
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-300">Auto-Response:</span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setIsAutoResponseEnabled(!isAutoResponseEnabled)}
                className={`border-[#328CC1]/40 ${isAutoResponseEnabled ? 'bg-green-600' : 'bg-gray-600'}`}
              >
                {isAutoResponseEnabled ? <Play className="w-3 h-3 mr-1" /> : <Pause className="w-3 h-3 mr-1" />}
                {isAutoResponseEnabled ? 'Enabled' : 'Disabled'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <Card key={alert.id} className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full ${getSeverityColor(alert.severity)}`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{alert.title}</CardTitle>
                    <CardDescription className="flex items-center space-x-4 mt-1">
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{alert.location}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(alert.timestamp).toLocaleString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{alert.source}</span>
                      </span>
                    </CardDescription>
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  <Badge className={`${getSeverityColor(alert.severity)} text-white`}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                  <Badge className={`${getStatusColor(alert.status)} text-white`}>
                    {alert.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 mb-4">{alert.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-black/20 p-3 rounded-lg">
                  <h5 className="font-medium text-[#F6F6F6] mb-1">Affected Area</h5>
                  <p className="text-sm text-gray-300">{alert.affectedArea}</p>
                </div>
                <div className="bg-black/20 p-3 rounded-lg">
                  <h5 className="font-medium text-[#F6F6F6] mb-1">Estimated Impact</h5>
                  <p className="text-sm text-gray-300">{alert.estimatedImpact?.toLocaleString()} people</p>
                </div>
                <div className="bg-black/20 p-3 rounded-lg">
                  <h5 className="font-medium text-[#F6F6F6] mb-1">Alert ID</h5>
                  <p className="text-sm text-gray-300">{alert.id}</p>
                </div>
              </div>

              {alert.autoActions.length > 0 && (
                <div className="mb-4">
                  <h5 className="font-medium text-[#F6F6F6] mb-2 flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                    Automated Actions Taken:
                  </h5>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                    {alert.autoActions.map((action, index) => (
                      <li key={index}>{action}</li>
                    ))}
                  </ul>
                </div>
              )}

              {alert.suggestedActions.length > 0 && (
                <div className="mb-4">
                  <h5 className="font-medium text-[#F6F6F6] mb-2 flex items-center">
                    <Zap className="w-4 h-4 mr-1 text-yellow-500" />
                    Suggested Manual Actions:
                  </h5>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                    {alert.suggestedActions.map((action, index) => (
                      <li key={index}>{action}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  {alert.status === 'active' && (
                    <Button
                      size="sm"
                      onClick={() => handleTakeAction(alert.id)}
                      className="bg-[#145214] hover:bg-[#145214]/80"
                    >
                      <Zap className="w-3 h-3 mr-1" />
                      Take Action
                    </Button>
                  )}
                  {alert.status === 'acknowledged' && (
                    <Button
                      size="sm"
                      onClick={() => handleResolveAlert(alert.id)}
                      className="bg-green-600 hover:bg-green-600/80"
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Mark Resolved
                    </Button>
                  )}
                  {(alert.status === 'active' || alert.status === 'acknowledged') && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEscalateAlert(alert.id)}
                      className="border-[#EF4444]/40 bg-transparent text-[#EF4444]"
                    >
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Escalate
                    </Button>
                  )}
                </div>
                <span className="text-xs text-gray-400">
                  {Math.floor((Date.now() - new Date(alert.timestamp).getTime()) / 60000)} minutes ago
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
          <CardContent className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-[#F6F6F6] mb-2">No alerts to display</h3>
            <p className="text-gray-300">
              {filter === 'all' 
                ? 'All environmental systems are operating normally.'
                : `No ${filter} alerts found.`
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
