"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  AlertTriangle,
  Camera,
  MapPin,
  Clock,
  User,
  FileText,
  Send,
  Zap,
  CheckCircle,
  ExternalLink
} from "lucide-react"

interface IncidentReport {
  id: string
  title: string
  description: string
  category: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  location: string
  coordinates?: { lat: number; lng: number }
  reportedBy: string
  reportedAt: string
  status: 'pending' | 'investigating' | 'resolved' | 'escalated'
  images?: string[]
  actionsTaken?: string[]
}

export const IncidentReportingForm = ({ onSubmit }: { onSubmit: (report: IncidentReport) => void }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    severity: '' as IncidentReport['severity'],
    location: '',
    reportedBy: '',
    images: [] as string[]
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const newReport: IncidentReport = {
      id: `INC-${Date.now()}`,
      ...formData,
      reportedAt: new Date().toISOString(),
      status: 'pending',
      severity: formData.severity as IncidentReport['severity']
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    onSubmit(newReport)
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      category: '',
      severity: '' as IncidentReport['severity'],
      location: '',
      reportedBy: '',
      images: []
    })
    
    setIsSubmitting(false)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    // In a real app, you'd upload these to a server
    const imageUrls = files.map(file => URL.createObjectURL(file))
    setFormData(prev => ({ ...prev, images: [...prev.images, ...imageUrls] }))
  }

  return (
    <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
          <span>Report Environmental Incident</span>
        </CardTitle>
        <CardDescription>
          Help us respond quickly to environmental threats in your area
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="incidentTitle">Incident Title</Label>
              <Input
                id="incidentTitle"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Oil spill in local river"
                className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="incidentCategory">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                <SelectTrigger className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]">
                  <SelectValue placeholder="Select incident type" />
                </SelectTrigger>
                <SelectContent className="bg-black border-[#328CC1]/20">
                  <SelectItem value="pollution">Water/Air Pollution</SelectItem>
                  <SelectItem value="wildlife">Wildlife Emergency</SelectItem>
                  <SelectItem value="deforestation">Illegal Deforestation</SelectItem>
                  <SelectItem value="waste">Illegal Waste Dumping</SelectItem>
                  <SelectItem value="chemical">Chemical Spill</SelectItem>
                  <SelectItem value="fire">Environmental Fire</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="incidentSeverity">Severity Level</Label>
              <Select value={formData.severity} onValueChange={(value) => setFormData(prev => ({ ...prev, severity: value as IncidentReport['severity'] }))}>
                <SelectTrigger className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]">
                  <SelectValue placeholder="Select severity" />
                </SelectTrigger>
                <SelectContent className="bg-black border-[#328CC1]/20">
                  <SelectItem value="low">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Low - Minor impact</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="medium">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span>Medium - Moderate impact</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="high">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>High - Significant impact</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="critical">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Critical - Immediate action required</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="incidentLocation">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#328CC1]" />
                <Input
                  id="incidentLocation"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Address or coordinates"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="incidentDescription">Detailed Description</Label>
            <Textarea
              id="incidentDescription"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe the incident in detail - what happened, when, current situation..."
              className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-32"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reportedBy">Your Name/Organization</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#328CC1]" />
              <Input
                id="reportedBy"
                value={formData.reportedBy}
                onChange={(e) => setFormData(prev => ({ ...prev, reportedBy: e.target.value }))}
                placeholder="Your name or organization"
                className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="incidentImages">Upload Images (Optional)</Label>
            <div className="border-2 border-dashed border-[#328CC1]/40 rounded-lg p-6 text-center">
              <Camera className="w-8 h-8 text-[#328CC1] mx-auto mb-2" />
              <p className="text-sm text-gray-300 mb-2">Upload photos of the incident</p>
              <input
                id="incidentImages"
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                title="Upload incident images"
                aria-label="Upload images of the incident"
              />
              <Button
                type="button"
                variant="outline"
                className="border-[#328CC1]/40 bg-transparent"
                onClick={() => document.getElementById('incidentImages')?.click()}
              >
                Choose Images
              </Button>
            </div>
            {formData.images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative w-full h-20">
                    <Image
                      src={image}
                      alt={`Incident ${index + 1}`}
                      fill
                      className="object-cover rounded border border-[#328CC1]/40"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#EF4444] hover:bg-[#DC2626]"
          >
            {isSubmitting ? (
              <>
                <Clock className="w-4 h-4 mr-2 animate-spin" />
                Submitting Report...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Submit Incident Report
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export const IncidentList = ({ incidents }: { incidents: IncidentReport[] }) => {
  const getSeverityColor = (severity: IncidentReport['severity']) => {
    switch (severity) {
      case 'low': return 'bg-green-500'
      case 'medium': return 'bg-yellow-500'
      case 'high': return 'bg-orange-500'
      case 'critical': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusColor = (status: IncidentReport['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-600'
      case 'investigating': return 'bg-blue-600'
      case 'resolved': return 'bg-green-600'
      case 'escalated': return 'bg-red-600'
      default: return 'bg-gray-600'
    }
  }

  return (
    <div className="space-y-4">
      {incidents.map((incident) => (
        <Card key={incident.id} className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{incident.title}</CardTitle>
                <CardDescription className="flex items-center space-x-4 mt-1">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{incident.location}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(incident.reportedAt).toLocaleDateString()}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <User className="w-3 h-3" />
                    <span>{incident.reportedBy}</span>
                  </span>
                </CardDescription>
              </div>
              <div className="flex flex-col space-y-2">
                <Badge className={`${getSeverityColor(incident.severity)} text-white`}>
                  {incident.severity.toUpperCase()}
                </Badge>
                <Badge className={`${getStatusColor(incident.status)} text-white`}>
                  {incident.status.toUpperCase()}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-4">{incident.description}</p>
            
            {incident.actionsTaken && incident.actionsTaken.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium text-[#F6F6F6] mb-2">Actions Taken:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                  {incident.actionsTaken.map((action, index) => (
                    <li key={index}>{action}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-gray-400">ID: {incident.id}</span>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="border-[#328CC1]/40 bg-transparent">
                  <FileText className="w-3 h-3 mr-1" />
                  View Details
                </Button>
                <Button size="sm" className="bg-[#145214] hover:bg-[#145214]/80">
                  <Zap className="w-3 h-3 mr-1" />
                  Take Action
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
