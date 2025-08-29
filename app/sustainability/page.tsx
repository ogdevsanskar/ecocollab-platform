"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useForestData } from "@/lib/global-forest-watch"
import { useNASAData } from "@/lib/nasa-api"
import {
  TrendingUp,
  TrendingDown,
  Target,
  Globe,
  Waves,
  TreePine,
  BarChart3,
  MapPin,
  Calendar,
  Award,
  AlertTriangle,
  CheckCircle,
  Calculator,
  Lightbulb,
  Users,
  Rocket,
  Camera,
  Upload,
  FileText,
  Download,
  Share2,
  BookOpen,
  Video,
  ExternalLink,
  Satellite,
  Flame,
  Scissors,
} from "lucide-react"

export default function SustainabilityPage() {
  const [selectedRegion, setSelectedRegion] = useState("global")
  const [selectedTimeframe, setSelectedTimeframe] = useState("2024")
  const [userRole, setUserRole] = useState<string | null>(null)
  const [forestAlerts, setForestAlerts] = useState<any>(null)
  const [climateData, setClimateData] = useState<any>(null)
  const [satelliteData, setSatelliteData] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const { getLocationAlerts } = useForestData()
  const { getEnvironmentalData, getLocationSatelliteData } = useNASAData()

  // Load real-time environmental data
  useEffect(() => {
    const loadEnvironmentalData = async () => {
      setLoading(true)
      try {
        // Get coordinates for selected region (sample coordinates)
        const coordinates = getRegionCoordinates(selectedRegion)
        
        // Fetch forest alerts
        const alerts = await getLocationAlerts(coordinates.lat, coordinates.lng)
        setForestAlerts(alerts)
        
        // Fetch climate data
        const climate = await getEnvironmentalData()
        setClimateData(climate)
        
        // Fetch satellite data
        const satellite = await getLocationSatelliteData(coordinates.lat, coordinates.lng)
        setSatelliteData(satellite)
        
      } catch (error) {
        console.error('Error loading environmental data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadEnvironmentalData()
  }, [selectedRegion, getLocationAlerts, getEnvironmentalData, getLocationSatelliteData])

  const getRegionCoordinates = (region: string) => {
    const coordinates: { [key: string]: { lat: number; lng: number } } = {
      global: { lat: 0, lng: 0 },
      'north-america': { lat: 45.0, lng: -100.0 },
      europe: { lat: 54.5, lng: 15.2 },
      asia: { lat: 34.0, lng: 100.0 },
      africa: { lat: 0.0, lng: 20.0 },
      'south-america': { lat: -15.0, lng: -60.0 },
      oceania: { lat: -25.0, lng: 140.0 }
    }
    return coordinates[region] || coordinates.global
  }

  // SDG Progress Data
  const sdgData = {
    sdg13: {
      title: "Climate Action",
      icon: Globe,
      color: "#0B3C5D",
      progress: 67,
      status: "On Track",
      targets: [
        { id: "13.1", name: "Strengthen resilience to climate hazards", progress: 72, trend: "up" },
        { id: "13.2", name: "Integrate climate measures into policies", progress: 58, trend: "up" },
        { id: "13.3", name: "Improve education on climate change", progress: 81, trend: "up" },
        { id: "13.a", name: "Mobilize climate finance", progress: 45, trend: "down" },
        { id: "13.b", name: "Promote climate planning in LDCs", progress: 63, trend: "up" },
      ],
    },
    sdg14: {
      title: "Life Below Water",
      icon: Waves,
      color: "#328CC1",
      progress: 52,
      status: "Needs Attention",
      targets: [
        { id: "14.1", name: "Reduce marine pollution", progress: 48, trend: "up" },
        { id: "14.2", name: "Protect marine ecosystems", progress: 61, trend: "up" },
        { id: "14.3", name: "Minimize ocean acidification", progress: 39, trend: "down" },
        { id: "14.4", name: "Regulate fishing practices", progress: 67, trend: "up" },
        { id: "14.5", name: "Conserve marine areas", progress: 58, trend: "up" },
      ],
    },
    sdg15: {
      title: "Life on Land",
      icon: TreePine,
      color: "#145214",
      progress: 59,
      status: "Moderate Progress",
      targets: [
        { id: "15.1", name: "Conserve terrestrial ecosystems", progress: 64, trend: "up" },
        { id: "15.2", name: "Halt deforestation", progress: 42, trend: "down" },
        { id: "15.3", name: "Combat desertification", progress: 56, trend: "up" },
        { id: "15.4", name: "Conserve mountain ecosystems", progress: 71, trend: "up" },
        { id: "15.5", name: "Protect biodiversity", progress: 53, trend: "down" },
      ],
    },
  }

  const regionalData = {
    global: { name: "Global", population: "8.1B", projects: 2847 },
    africa: { name: "Africa", population: "1.4B", projects: 523 },
    asia: { name: "Asia", population: "4.7B", projects: 1204 },
    europe: { name: "Europe", population: "748M", projects: 687 },
    americas: { name: "Americas", population: "1.0B", projects: 433 },
  }

  const impactMetrics = [
    { label: "CO₂ Reduced", value: "2.4M", unit: "tons", trend: "up", change: "+12%" },
    { label: "Forest Protected", value: "847K", unit: "hectares", trend: "up", change: "+8%" },
    { label: "Ocean Cleaned", value: "156K", unit: "tons plastic", trend: "up", change: "+15%" },
    { label: "Species Protected", value: "1,247", unit: "species", trend: "up", change: "+6%" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "On Track":
        return "bg-[#145214] text-white"
      case "Needs Attention":
        return "bg-orange-600 text-white"
      case "Moderate Progress":
        return "bg-[#328CC1] text-white"
      default:
        return "bg-gray-600 text-white"
    }
  }

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? TrendingUp : TrendingDown
  }

  const getTrendColor = (trend: string) => {
    return trend === "up" ? "text-[#145214]" : "text-red-500"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0A0A0A] to-[#0B3C5D]/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-[#F6F6F6] mb-2">Sustainability Scorecards</h1>
              <p className="text-[#328CC1] text-lg">Track progress against SDG 13, 14, and 15 goals</p>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-40 bg-black/40 border-[#328CC1]/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(regionalData).map(([key, data]) => (
                    <SelectItem key={key} value={key}>
                      {data.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger className="w-32 bg-black/40 border-[#328CC1]/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Regional Overview */}
          <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-8 h-8 text-[#328CC1]" />
                  <div>
                    <p className="text-sm text-gray-400">Region</p>
                    <p className="text-xl font-bold text-[#F6F6F6]">
                      {regionalData[selectedRegion as keyof typeof regionalData].name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="w-8 h-8 text-[#145214]" />
                  <div>
                    <p className="text-sm text-gray-400">Population</p>
                    <p className="text-xl font-bold text-[#F6F6F6]">
                      {regionalData[selectedRegion as keyof typeof regionalData].population}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="w-8 h-8 text-[#328CC1]" />
                  <div>
                    <p className="text-sm text-gray-400">Active Projects</p>
                    <p className="text-xl font-bold text-[#F6F6F6]">
                      {regionalData[selectedRegion as keyof typeof regionalData].projects}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-8 h-8 text-[#145214]" />
                  <div>
                    <p className="text-sm text-gray-400">Reporting Period</p>
                    <p className="text-xl font-bold text-[#F6F6F6]">{selectedTimeframe}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Impact Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {impactMetrics.map((metric, index) => {
            const TrendIcon = getTrendIcon(metric.trend)
            return (
              <Card key={index} className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-400">{metric.label}</p>
                    <div className={`flex items-center space-x-1 ${getTrendColor(metric.trend)}`}>
                      <TrendIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">{metric.change}</span>
                    </div>
                  </div>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-2xl font-bold text-[#F6F6F6]">{metric.value}</p>
                    <p className="text-sm text-gray-400">{metric.unit}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Real-Time Environmental Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Forest Alerts */}
          <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <TreePine className="w-5 h-5 text-green-500" />
                <CardTitle className="text-[#F6F6F6]">Forest Monitoring</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-gray-400">Loading forest data...</div>
              ) : forestAlerts ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Fire Alerts</span>
                    <Badge variant={forestAlerts.fireAlerts?.length > 0 ? "destructive" : "secondary"}>
                      <Flame className="w-3 h-3 mr-1" />
                      {forestAlerts.fireAlerts?.length || 0}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Deforestation</span>
                    <Badge variant={forestAlerts.deforestationAlerts?.length > 0 ? "destructive" : "secondary"}>
                      <Scissors className="w-3 h-3 mr-1" />
                      {forestAlerts.deforestationAlerts?.length || 0}
                    </Badge>
                  </div>
                  <div className="pt-2 border-t border-gray-600">
                    <div className="text-lg font-bold text-[#F6F6F6]">
                      Total Alerts: {forestAlerts.totalAlerts || 0}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-gray-400">No forest data available</div>
              )}
            </CardContent>
          </Card>

          {/* Climate Data */}
          <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-blue-500" />
                <CardTitle className="text-[#F6F6F6]">Climate Indicators</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-gray-400">Loading climate data...</div>
              ) : climateData ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Temperature Anomaly</span>
                    <span className="text-yellow-400 font-medium">
                      +{climateData.global_temperature_anomaly}°C
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">CO₂ Level</span>
                    <span className="text-red-400 font-medium">
                      {climateData.co2_level} ppm
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Arctic Sea Ice</span>
                    <span className="text-blue-400 font-medium">
                      {climateData.arctic_sea_ice_extent} M km²
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-gray-400">No climate data available</div>
              )}
            </CardContent>
          </Card>

          {/* Satellite Data */}
          <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Satellite className="w-5 h-5 text-purple-500" />
                <CardTitle className="text-[#F6F6F6]">Satellite Monitoring</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-gray-400">Loading satellite data...</div>
              ) : satelliteData ? (
                <div className="space-y-3">
                  <div className="text-sm text-gray-400">
                    Latest imagery available for {selectedRegion.replace('-', ' ')}
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-[#F6F6F6]">Landsat data</span>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full bg-transparent border-[#328CC1] text-[#328CC1] hover:bg-[#328CC1] hover:text-white"
                    onClick={() => window.open('/maps', '_blank')}
                  >
                    View on Map
                  </Button>
                </div>
              ) : (
                <div className="text-gray-400">No satellite data available</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* SDG Scorecards */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-black/40 border-[#328CC1]/30">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sdg13">SDG 13</TabsTrigger>
            <TabsTrigger value="sdg14">SDG 14</TabsTrigger>
            <TabsTrigger value="sdg15">SDG 15</TabsTrigger>
            <TabsTrigger value="tools">Tools & Calculators</TabsTrigger>
            <TabsTrigger value="learning">Learning Center</TabsTrigger>
            <TabsTrigger value="reporting">Reporting</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(sdgData).map(([key, sdg]) => {
                const IconComponent = sdg.icon
                return (
                  <Card key={key} className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                            sdg.color === "#0B3C5D" ? "bg-[#0B3C5D]" :
                            sdg.color === "#328CC1" ? "bg-[#328CC1]" :
                            "bg-[#145214]"
                          }`}>
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-[#F6F6F6]">{sdg.title}</CardTitle>
                            <CardDescription>SDG {key.replace("sdg", "")}</CardDescription>
                          </div>
                        </div>
                        <Badge className={getStatusColor(sdg.status)}>{sdg.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-400">Overall Progress</span>
                            <span className="text-sm font-medium text-[#F6F6F6]">{sdg.progress}%</span>
                          </div>
                          <Progress value={sdg.progress} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-[#F6F6F6]">Key Targets:</p>
                          {sdg.targets.slice(0, 3).map((target) => {
                            const TrendIcon = getTrendIcon(target.trend)
                            return (
                              <div key={target.id} className="flex items-center justify-between text-sm">
                                <span className="text-gray-400">{target.id}</span>
                                <div className="flex items-center space-x-2">
                                  <span className="text-[#F6F6F6]">{target.progress}%</span>
                                  <TrendIcon className={`w-3 h-3 ${getTrendColor(target.trend)}`} />
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {Object.entries(sdgData).map(([key, sdg]) => (
            <TabsContent key={key} value={key}>
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                      sdg.color === "#0B3C5D" ? "bg-[#0B3C5D]" :
                      sdg.color === "#328CC1" ? "bg-[#328CC1]" :
                      "bg-[#145214]"
                    }`}>
                      <sdg.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-[#F6F6F6]">{sdg.title}</CardTitle>
                      <CardDescription className="text-lg">
                        Detailed progress tracking for SDG {key.replace("sdg", "")}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {sdg.targets.map((target) => {
                      const TrendIcon = getTrendIcon(target.trend)
                      return (
                        <div key={target.id} className="border border-[#328CC1]/20 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <Badge variant="outline" className="border-[#328CC1]/50 text-[#328CC1]">
                                {target.id}
                              </Badge>
                              <h3 className="font-medium text-[#F6F6F6]">{target.name}</h3>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-lg font-bold text-[#F6F6F6]">{target.progress}%</span>
                              <TrendIcon className={`w-5 h-5 ${getTrendColor(target.trend)}`} />
                            </div>
                          </div>
                          <Progress value={target.progress} className="h-3" />
                          <div className="mt-2 flex items-center justify-between text-sm">
                            <span className="text-gray-400">
                              {target.progress >= 70
                                ? "On track"
                                : target.progress >= 50
                                  ? "Moderate progress"
                                  : "Needs attention"}
                            </span>
                            <span className={getTrendColor(target.trend)}>
                              {target.trend === "up" ? "Improving" : "Declining"}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}

          <TabsContent value="tools">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* Carbon Footprint Calculator */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <Calculator className="w-5 h-5 text-[#145214]" />
                    <span>Carbon Footprint Calculator</span>
                  </CardTitle>
                  <CardDescription>Calculate your personal or organizational carbon emissions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Transportation (miles/year)</label>
                    <input
                      type="number"
                      placeholder="15000"
                      className="w-full bg-black/20 border border-[#328CC1]/20 rounded-md p-2 text-[#F6F6F6]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Energy Usage (kWh/month)</label>
                    <input
                      type="number"
                      placeholder="850"
                      className="w-full bg-black/20 border border-[#328CC1]/20 rounded-md p-2 text-[#F6F6F6]"
                    />
                  </div>
                  <Button className="w-full bg-[#145214] hover:bg-[#145214]/80 text-white">
                    Calculate Footprint
                  </Button>
                  <div className="p-3 bg-[#145214]/10 border border-[#145214]/20 rounded-lg">
                    <p className="text-sm text-[#145214] font-medium">Estimated Annual CO₂: 12.4 tons</p>
                    <p className="text-xs text-gray-400 mt-1">Global average: 4.8 tons per person</p>
                  </div>
                </CardContent>
              </Card>

              {/* Sustainability Assessment */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <Target className="w-5 h-5 text-[#328CC1]" />
                    <span>Sustainability Assessment</span>
                  </CardTitle>
                  <CardDescription>Evaluate your organization&apos;s sustainability practices</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300">Energy Efficiency</span>
                      <Badge className="bg-[#145214]/20 text-[#145214]">85%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300">Waste Management</span>
                      <Badge className="bg-[#328CC1]/20 text-[#328CC1]">72%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300">Water Conservation</span>
                      <Badge className="bg-orange-500/20 text-orange-500">45%</Badge>
                    </div>
                  </div>
                  <Button className="w-full bg-[#328CC1] hover:bg-[#328CC1]/80 text-white">
                    Start Full Assessment
                  </Button>
                </CardContent>
              </Card>

              {/* SDG Goal Tracker */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <Rocket className="w-5 h-5 text-[#0B3C5D]" />
                    <span>SDG Goal Tracker</span>
                  </CardTitle>
                  <CardDescription>Set and track your SDG contribution goals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-300">Climate Action Goal</span>
                        <span className="text-sm text-[#F6F6F6]">67%</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-300">Clean Water Goal</span>
                        <span className="text-sm text-[#F6F6F6]">89%</span>
                      </div>
                      <Progress value={89} className="h-2" />
                    </div>
                  </div>
                  <Button className="w-full bg-[#0B3C5D] hover:bg-[#0B3C5D]/80 text-white">
                    Set New Goals
                  </Button>
                </CardContent>
              </Card>

              {/* Impact Measurement */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5 text-[#145214]" />
                    <span>Impact Measurement</span>
                  </CardTitle>
                  <CardDescription>Measure and visualize your environmental impact</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#145214]">-2.4t</p>
                      <p className="text-xs text-gray-400">CO₂ Reduced</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#328CC1]">156</p>
                      <p className="text-xs text-gray-400">Trees Planted</p>
                    </div>
                  </div>
                  <Button className="w-full bg-[#145214] hover:bg-[#145214]/80 text-white">
                    <Camera className="w-4 h-4 mr-2" />
                    Upload Evidence
                  </Button>
                </CardContent>
              </Card>

              {/* Certification Tracker */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <Award className="w-5 h-5 text-[#328CC1]" />
                    <span>Certifications</span>
                  </CardTitle>
                  <CardDescription>Track sustainability certifications and standards</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300">ISO 14001</span>
                      <CheckCircle className="w-4 h-4 text-[#145214]" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300">B-Corp</span>
                      <AlertTriangle className="w-4 h-4 text-orange-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300">Carbon Neutral</span>
                      <CheckCircle className="w-4 h-4 text-[#145214]" />
                    </div>
                  </div>
                  <Button className="w-full bg-[#328CC1] hover:bg-[#328CC1]/80 text-white">
                    Apply for Certification
                  </Button>
                </CardContent>
              </Card>

              {/* Collaboration Hub */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <Users className="w-5 h-5 text-[#0B3C5D]" />
                    <span>Collaboration Hub</span>
                  </CardTitle>
                  <CardDescription>Connect with sustainability partners and initiatives</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Button size="sm" variant="outline" className="w-full border-[#145214]/40 text-[#145214] bg-transparent">
                      Join Forest Initiative
                    </Button>
                    <Button size="sm" variant="outline" className="w-full border-[#328CC1]/40 text-[#328CC1] bg-transparent">
                      Ocean Cleanup Network
                    </Button>
                    <Button size="sm" variant="outline" className="w-full border-[#0B3C5D]/40 text-[#0B3C5D] bg-transparent">
                      Climate Action Alliance
                    </Button>
                  </div>
                  <div className="flex items-center justify-center pt-2">
                    <span className="text-xs text-gray-400">2,847 active collaborators</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="learning">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Learning Resources */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-[#145214]" />
                    <span>Learning Resources</span>
                  </CardTitle>
                  <CardDescription>Expand your sustainability knowledge with curated resources</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-[#145214]/10 border border-[#145214]/20 rounded-lg hover:bg-[#145214]/20 transition-colors cursor-pointer">
                      <FileText className="w-5 h-5 text-[#145214]" />
                      <div className="flex-1">
                        <p className="font-medium text-[#F6F6F6]">Climate Science Fundamentals</p>
                        <p className="text-sm text-gray-400">PDF Guide • 45 pages</p>
                      </div>
                      <Download className="w-4 h-4 text-[#328CC1]" />
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-[#328CC1]/10 border border-[#328CC1]/20 rounded-lg hover:bg-[#328CC1]/20 transition-colors cursor-pointer">
                      <Video className="w-5 h-5 text-[#328CC1]" />
                      <div className="flex-1">
                        <p className="font-medium text-[#F6F6F6]">Ocean Conservation Masterclass</p>
                        <p className="text-sm text-gray-400">Video Series • 12 episodes</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#328CC1]" />
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-[#0B3C5D]/10 border border-[#0B3C5D]/20 rounded-lg hover:bg-[#0B3C5D]/20 transition-colors cursor-pointer">
                      <Lightbulb className="w-5 h-5 text-[#0B3C5D]" />
                      <div className="flex-1">
                        <p className="font-medium text-[#F6F6F6]">Renewable Energy Innovation</p>
                        <p className="text-sm text-gray-400">Interactive Course • 8 modules</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#328CC1]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Best Practices */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <Target className="w-5 h-5 text-[#328CC1]" />
                    <span>Best Practices</span>
                  </CardTitle>
                  <CardDescription>Implementation guides and proven strategies</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 border border-[#328CC1]/20 rounded-lg">
                      <h4 className="font-medium text-[#F6F6F6] mb-2">Circular Economy Implementation</h4>
                      <p className="text-sm text-gray-400 mb-3">Step-by-step guide to implementing circular economy principles in your organization.</p>
                      <div className="flex items-center justify-between">
                        <Badge className="bg-[#145214]/20 text-[#145214]">Beginner</Badge>
                        <Button size="sm" className="bg-[#328CC1] hover:bg-[#328CC1]/80 text-white">
                          Read Guide
                        </Button>
                      </div>
                    </div>
                    <div className="p-3 border border-[#328CC1]/20 rounded-lg">
                      <h4 className="font-medium text-[#F6F6F6] mb-2">Carbon Neutral Strategies</h4>
                      <p className="text-sm text-gray-400 mb-3">Comprehensive approach to achieving carbon neutrality through verified methods.</p>
                      <div className="flex items-center justify-between">
                        <Badge className="bg-[#328CC1]/20 text-[#328CC1]">Intermediate</Badge>
                        <Button size="sm" className="bg-[#328CC1] hover:bg-[#328CC1]/80 text-white">
                          Read Guide
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Webinars & Events */}
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-[#0B3C5D]" />
                    <span>Upcoming Webinars & Events</span>
                  </CardTitle>
                  <CardDescription>Join live sessions with sustainability experts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border border-[#328CC1]/20 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className="bg-[#145214]/20 text-[#145214]">Dec 28, 2024</Badge>
                        <Badge variant="outline" className="border-[#328CC1]/40 text-[#328CC1]">Live</Badge>
                      </div>
                      <h4 className="font-medium text-[#F6F6F6] mb-2">Climate Finance Mechanisms</h4>
                      <p className="text-sm text-gray-400 mb-3">Understanding green bonds, carbon credits, and sustainable finance.</p>
                      <Button size="sm" className="w-full bg-[#328CC1] hover:bg-[#328CC1]/80 text-white">
                        Register Now
                      </Button>
                    </div>
                    <div className="p-4 border border-[#328CC1]/20 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className="bg-[#145214]/20 text-[#145214]">Jan 15, 2025</Badge>
                        <Badge variant="outline" className="border-orange-500/40 text-orange-500">Workshop</Badge>
                      </div>
                      <h4 className="font-medium text-[#F6F6F6] mb-2">Biodiversity Assessment Tools</h4>
                      <p className="text-sm text-gray-400 mb-3">Hands-on training with AI-powered biodiversity monitoring.</p>
                      <Button size="sm" className="w-full bg-[#328CC1] hover:bg-[#328CC1]/80 text-white">
                        Register Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reporting">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Generate Reports</span>
                  </CardTitle>
                  <CardDescription>Create comprehensive sustainability reports for stakeholders</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Button className="w-full bg-[#0B3C5D] hover:bg-[#0B3C5D]/80 text-white">
                      <Award className="w-4 h-4 mr-2" />
                      Annual Sustainability Report
                    </Button>
                    <Button variant="outline" className="w-full border-[#328CC1]/50 text-[#328CC1] bg-transparent">
                      <Target className="w-4 h-4 mr-2" />
                      SDG Progress Summary
                    </Button>
                    <Button variant="outline" className="w-full border-[#145214]/50 text-[#145214] bg-transparent">
                      <Globe className="w-4 h-4 mr-2" />
                      Regional Impact Analysis
                    </Button>
                    <Button variant="outline" className="w-full border-[#328CC1]/50 text-[#328CC1] bg-transparent">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Custom Data
                    </Button>
                    <Button variant="outline" className="w-full border-[#145214]/50 text-[#145214] bg-transparent">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share with Stakeholders
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-[#F6F6F6] flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5" />
                    <span>Action Items</span>
                  </CardTitle>
                  <CardDescription>Priority areas requiring immediate attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="font-medium text-[#F6F6F6]">Ocean Acidification</p>
                        <p className="text-sm text-gray-400">SDG 14.3 - 39% progress</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="font-medium text-[#F6F6F6]">Deforestation</p>
                        <p className="text-sm text-gray-400">SDG 15.2 - 42% progress</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-[#145214]/10 border border-[#145214]/20 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-[#145214]" />
                      <div>
                        <p className="font-medium text-[#F6F6F6]">Climate Education</p>
                        <p className="text-sm text-gray-400">SDG 13.3 - 81% progress</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
