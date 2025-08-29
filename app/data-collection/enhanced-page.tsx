"use client"

import { useState, useRef, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import Navigation from '@/components/navigation'
import {
  Camera,
  MapPin,
  Upload,
  CheckCircle,
  Thermometer,
  Fish,
  Factory,
  TreePine,
  Satellite,
  Wifi,
  WifiOff,
  Database,
  Target,
  Star,
  Globe,
  Users,
} from 'lucide-react'

interface DataSubmission {
  id: string
  type: string
  location: { lat: number; lng: number; address: string }
  timestamp: Date
  status: 'pending' | 'validated' | 'rejected'
  trustScore: number
  data: any
  photos: string[]
  verified: boolean
}

export default function DataCollectionPage() {
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number; accuracy: number } | null>(null)
  const [isOnline, setIsOnline] = useState(true)
  const [pendingSubmissions, setPendingSubmissions] = useState<DataSubmission[]>([])
  const [activeForm, setActiveForm] = useState('environmental')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [formData, setFormData] = useState({
    type: '',
    severity: 50,
    description: '',
    temperature: '',
    humidity: '',
    windSpeed: '',
    visibility: '',
    species: '',
    count: '',
    behavior: '',
    wasteType: '',
    amount: '',
    source: '',
  })

  // Get current location
  const getCurrentLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
          })
        },
        (error) => {
          console.error('Error getting location:', error)
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 300000 }
      )
    }
  }, [])

  // File upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setUploadedFiles(prev => [...prev, ...files])
    }
  }

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const submission: DataSubmission = {
        id: Date.now().toString(),
        type: formData.type,
        location: {
          lat: currentLocation?.lat || 0,
          lng: currentLocation?.lng || 0,
          address: 'Location detected',
        },
        timestamp: new Date(),
        status: 'pending',
        trustScore: 85,
        data: formData,
        photos: uploadedFiles.map(file => URL.createObjectURL(file)),
        verified: false,
      }

      if (isOnline) {
        const response = await fetch('/api/environmental-data/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission),
        })
        
        if (response.ok) {
          alert('Data submitted successfully!')
          setFormData({
            type: '',
            severity: 50,
            description: '',
            temperature: '',
            humidity: '',
            windSpeed: '',
            visibility: '',
            species: '',
            count: '',
            behavior: '',
            wasteType: '',
            amount: '',
            source: '',
          })
          setUploadedFiles([])
        }
      } else {
        setPendingSubmissions(prev => [...prev, submission])
        alert('Data saved offline. Will sync when connection is restored.')
      }
    } catch (error) {
      console.error('Submission error:', error)
      alert('Failed to submit data. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#0B3C5D]/10 to-[#0A0A0A]">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#F6F6F6]">
              Environmental Data Collection
            </h1>
            <p className="text-[#328CC1] mt-2">
              Contribute to global environmental monitoring through crowdsourced data
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="w-5 h-5 text-green-400" />
              ) : (
                <WifiOff className="w-5 h-5 text-red-400" />
              )}
              <span className="text-sm text-[#F6F6F6]">
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
            <Button onClick={getCurrentLocation} variant="outline" size="sm" className="border-[#328CC1] text-[#328CC1] hover:bg-[#328CC1]/10">
              <MapPin className="w-4 h-4 mr-2" />
              Get Location
            </Button>
          </div>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Submissions', value: '89,342', icon: Database, color: 'text-blue-400' },
            { label: 'Active Contributors', value: '15,247', icon: Users, color: 'text-green-400' },
            { label: 'Countries Covered', value: '156', icon: Globe, color: 'text-purple-400' },
            { label: 'Data Quality Score', value: '94%', icon: Star, color: 'text-yellow-400' },
          ].map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index} className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">{stat.label}</p>
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                    <IconComponent className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Location Status */}
        {currentLocation && (
          <Card className="bg-green-900/20 border-green-500/30 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-green-400" />
                <div>
                  <p className="font-semibold text-green-400">Location Detected</p>
                  <p className="text-sm text-green-300">
                    Lat: {currentLocation.lat.toFixed(6)}, Lng: {currentLocation.lng.toFixed(6)}
                    <span className="ml-2">Accuracy: ±{Math.round(currentLocation.accuracy)}m</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs value={activeForm} onValueChange={setActiveForm} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-black/40 border border-[#328CC1]/30">
            <TabsTrigger value="environmental" className="data-[state=active]:bg-[#328CC1]/20 text-[#F6F6F6]">
              <Thermometer className="w-4 h-4 mr-2" />
              Environmental
            </TabsTrigger>
            <TabsTrigger value="wildlife" className="data-[state=active]:bg-[#328CC1]/20 text-[#F6F6F6]">
              <Fish className="w-4 h-4 mr-2" />
              Wildlife
            </TabsTrigger>
            <TabsTrigger value="pollution" className="data-[state=active]:bg-[#328CC1]/20 text-[#F6F6F6]">
              <Factory className="w-4 h-4 mr-2" />
              Pollution
            </TabsTrigger>
            <TabsTrigger value="conservation" className="data-[state=active]:bg-[#328CC1]/20 text-[#F6F6F6]">
              <TreePine className="w-4 h-4 mr-2" />
              Conservation
            </TabsTrigger>
          </TabsList>

          <TabsContent value="environmental" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#F6F6F6]">
                    <Thermometer className="w-5 h-5" />
                    Environmental Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="env-type" className="text-[#F6F6F6]">Observation Type</Label>
                      <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                        <SelectTrigger className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]">
                          <SelectValue placeholder="Select observation type" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/90 border-[#328CC1]/30">
                          <SelectItem value="air-quality" className="text-[#F6F6F6]">Air Quality</SelectItem>
                          <SelectItem value="water-quality" className="text-[#F6F6F6]">Water Quality</SelectItem>
                          <SelectItem value="soil-condition" className="text-[#F6F6F6]">Soil Condition</SelectItem>
                          <SelectItem value="weather-anomaly" className="text-[#F6F6F6]">Weather Anomaly</SelectItem>
                          <SelectItem value="temperature-reading" className="text-[#F6F6F6]">Temperature Reading</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="severity" className="text-[#F6F6F6]">Severity Level: {formData.severity}%</Label>
                      <Slider
                        value={[formData.severity]}
                        onValueChange={([value]) => setFormData(prev => ({ ...prev, severity: value }))}
                        max={100}
                        step={1}
                        className="mt-2"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="temperature" className="text-[#F6F6F6]">Temperature (°C)</Label>
                        <Input
                          type="number"
                          value={formData.temperature}
                          onChange={(e) => setFormData(prev => ({ ...prev, temperature: e.target.value }))}
                          placeholder="25.5"
                          className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="humidity" className="text-[#F6F6F6]">Humidity (%)</Label>
                        <Input
                          type="number"
                          value={formData.humidity}
                          onChange={(e) => setFormData(prev => ({ ...prev, humidity: e.target.value }))}
                          placeholder="65"
                          className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="description" className="text-[#F6F6F6]">Description</Label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Describe your environmental observation..."
                        className="min-h-[100px] bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isSubmitting || !currentLocation} 
                      className="w-full bg-[#328CC1] hover:bg-[#328CC1]/80 text-white"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Environmental Data'}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#F6F6F6]">
                    <Camera className="w-5 h-5" />
                    Media Upload
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-[#328CC1]/30 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-[#328CC1]" />
                    <p className="text-[#F6F6F6] mb-2">
                      Upload photos or videos
                    </p>
                    <p className="text-sm text-gray-400">
                      Supports: JPEG, PNG, MP4, MOV (max 10 files)
                    </p>
                    <label htmlFor="media-upload" className="sr-only">
                      Upload media files
                    </label>
                    <input
                      id="media-upload"
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      onChange={handleFileUpload}
                      className="mt-4 text-[#F6F6F6]"
                      aria-label="Upload media files"
                    />
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <Label className="text-[#F6F6F6]">Uploaded Files ({uploadedFiles.length})</Label>
                      <div className="grid grid-cols-1 gap-2">
                        {uploadedFiles.map((file, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-[#328CC1]/10 rounded border border-[#328CC1]/20">
                            <Camera className="w-4 h-4 text-[#328CC1]" />
                            <span className="text-sm text-[#F6F6F6] truncate">{file.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="wildlife" className="mt-6">
            <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#F6F6F6]">
                  <Fish className="w-5 h-5" />
                  Wildlife Observation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="species" className="text-[#F6F6F6]">Species</Label>
                    <Input
                      value={formData.species}
                      onChange={(e) => setFormData(prev => ({ ...prev, species: e.target.value }))}
                      placeholder="e.g., Panthera leo, Oak tree, Coral reef"
                      className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="count" className="text-[#F6F6F6]">Count/Population</Label>
                    <Input
                      type="number"
                      value={formData.count}
                      onChange={(e) => setFormData(prev => ({ ...prev, count: e.target.value }))}
                      placeholder="Number observed"
                      className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="behavior" className="text-[#F6F6F6]">Behavior/Condition</Label>
                  <Textarea
                    value={formData.behavior}
                    onChange={(e) => setFormData(prev => ({ ...prev, behavior: e.target.value }))}
                    placeholder="Describe behavior, health status, habitat condition..."
                    className="min-h-[100px] bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pollution" className="mt-6">
            <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#F6F6F6]">
                  <Factory className="w-5 h-5" />
                  Pollution Report
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="waste-type" className="text-[#F6F6F6]">Pollution Type</Label>
                    <Select value={formData.wasteType} onValueChange={(value) => setFormData(prev => ({ ...prev, wasteType: value }))}>
                      <SelectTrigger className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]">
                        <SelectValue placeholder="Select pollution type" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/90 border-[#328CC1]/30">
                        <SelectItem value="plastic-waste" className="text-[#F6F6F6]">Plastic Waste</SelectItem>
                        <SelectItem value="chemical-spill" className="text-[#F6F6F6]">Chemical Spill</SelectItem>
                        <SelectItem value="oil-pollution" className="text-[#F6F6F6]">Oil Pollution</SelectItem>
                        <SelectItem value="air-pollution" className="text-[#F6F6F6]">Air Pollution</SelectItem>
                        <SelectItem value="noise-pollution" className="text-[#F6F6F6]">Noise Pollution</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="amount" className="text-[#F6F6F6]">Estimated Amount</Label>
                    <Input
                      value={formData.amount}
                      onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                      placeholder="e.g., 50 kg, 100 liters, widespread"
                      className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="conservation" className="mt-6">
            <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#F6F6F6]">
                  <TreePine className="w-5 h-5" />
                  Conservation Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="conservation-type" className="text-[#F6F6F6]">Activity Type</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]">
                      <SelectValue placeholder="Select conservation activity" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/90 border-[#328CC1]/30">
                      <SelectItem value="tree-planting" className="text-[#F6F6F6]">Tree Planting</SelectItem>
                      <SelectItem value="cleanup-effort" className="text-[#F6F6F6]">Cleanup Effort</SelectItem>
                      <SelectItem value="habitat-restoration" className="text-[#F6F6F6]">Habitat Restoration</SelectItem>
                      <SelectItem value="species-monitoring" className="text-[#F6F6F6]">Species Monitoring</SelectItem>
                      <SelectItem value="education-outreach" className="text-[#F6F6F6]">Education & Outreach</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Data Validation Info */}
        <Card className="bg-black/40 border-[#328CC1]/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#F6F6F6]">
              <Target className="w-5 h-5" />
              Data Quality & Validation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 border border-[#328CC1]/30 rounded-lg bg-black/20">
                <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <h3 className="font-semibold text-[#F6F6F6]">GPS Verification</h3>
                <p className="text-sm text-gray-400">
                  Location accuracy validated using high-precision GPS
                </p>
              </div>
              <div className="text-center p-4 border border-[#328CC1]/30 rounded-lg bg-black/20">
                <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <h3 className="font-semibold text-[#F6F6F6]">Trust Score</h3>
                <p className="text-sm text-gray-400">
                  Your contribution quality score: 85/100
                </p>
              </div>
              <div className="text-center p-4 border border-[#328CC1]/30 rounded-lg bg-black/20">
                <Satellite className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h3 className="font-semibold text-[#F6F6F6]">Cross-Validation</h3>
                <p className="text-sm text-gray-400">
                  Data verified against satellite imagery and other sources
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
