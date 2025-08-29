"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Navigation from '@/components/navigation'
import {
  Camera,
  MapPin,
  Upload,
  CheckCircle,
  TreePine,
  Fish,
  BarChart3,
  Leaf,
} from 'lucide-react'

export default function DataCollectionPage() {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [userRole, setUserRole] = useState<'contributor' | 'validator' | 'admin'>('contributor')

  const connectWallet = () => {
    setIsWalletConnected(true)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      console.log('Files selected:', files.length)
    }
  }

  const recentSubmissions = [
    {
      id: 1,
      type: "Forest Conservation",
      title: "Illegal Logging Alert - Costa Rica",
      description: "Illegal logging activity detected with GPS coordinates",
      location: "Costa Rica",
      submitter: "EcoWatcher_CR",
      time: "15 minutes ago",
      status: "Urgent",
      verified: false,
      icon: TreePine,
    },
    {
      id: 2,
      type: "Marine Species",
      title: "Marine Species Sighting - Mediterranean",
      description: "Rare dolphin species spotted with photo evidence",
      location: "Mediterranean Sea",
      submitter: "MarineBio_IT",
      time: "2 hours ago",
      status: "Verified",
      verified: true,
      icon: Fish,
    },
    {
      id: 3,
      type: "Air Quality",
      title: "Air Quality Measurement - Beijing",
      description: "PM2.5 levels recorded at 85 μg/m³",
      location: "Beijing, China",
      submitter: "AirWatch_CN",
      time: "4 hours ago",
      status: "High",
      verified: true,
      icon: BarChart3,
    },
  ]

  const dataStats = {
    totalSubmissions: "48.2K",
    verifiedData: "42.1K",
    activeContributors: "8.7K",
    dataPoints: "156K",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#0B3C5D] to-[#0A0A0A] text-[#F6F6F6]">
      <Navigation isWalletConnected={isWalletConnected} userRole={userRole} onConnectWallet={connectWallet} />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Crowdsourced Environmental Data Collection</h1>
          <p className="text-gray-400">
            Contribute to global environmental monitoring by submitting verified data from your location
          </p>
        </div>

        {/* Data Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Submissions</p>
                  <p className="text-2xl font-bold">{dataStats.totalSubmissions}</p>
                </div>
                <Upload className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Verified Data</p>
                  <p className="text-2xl font-bold">{dataStats.verifiedData}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Active Contributors</p>
                  <p className="text-2xl font-bold">{dataStats.activeContributors}</p>
                </div>
                <MapPin className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Data Points</p>
                  <p className="text-2xl font-bold">{dataStats.dataPoints}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-cyan-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Submit Data Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Submit Environmental Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="data-type">Data Type</Label>
                <select 
                  id="data-type"
                  title="Select environmental data type"
                  aria-label="Select environmental data type"
                  className="w-full mt-1 p-2 bg-black/20 border border-[#328CC1]/30 rounded text-[#F6F6F6]"
                >
                  <option value="">Select data type</option>
                  <option value="air-quality">Air Quality</option>
                  <option value="water-quality">Water Quality</option>
                  <option value="wildlife">Wildlife Sighting</option>
                  <option value="pollution">Pollution Incident</option>
                  <option value="conservation">Conservation Activity</option>
                </select>
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <Input 
                  id="location"
                  placeholder="Enter location or GPS coordinates"
                  className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description"
                  placeholder="Describe your environmental observation..."
                  className="bg-black/20 border-[#328CC1]/30 text-[#F6F6F6]"
                />
              </div>

              <div>
                <Label htmlFor="media-upload">Upload Media Files</Label>
                <p className="text-sm text-gray-400">
                  Supports: JPEG, PNG, MP4, MOV (max 10 files)
                </p>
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

              <Button className="w-full bg-[#328CC1] hover:bg-[#2A759F] text-white">
                <Upload className="w-4 h-4 mr-2" />
                Submit Data
              </Button>
            </CardContent>
          </Card>

          {/* Recent Submissions */}
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Recent Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentSubmissions.map((submission) => {
                  const IconComponent = submission.icon
                  return (
                    <div key={submission.id} className="border border-[#328CC1]/20 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4 text-blue-400" />
                          <span className="text-sm text-gray-400">{submission.type}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {submission.verified ? (
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          ) : (
                            <div className="w-4 h-4 border border-yellow-400 rounded-full" />
                          )}
                          <span className={`text-xs px-2 py-1 rounded ${
                            submission.status === 'Verified' ? 'bg-green-500/20 text-green-400' :
                            submission.status === 'Urgent' ? 'bg-red-500/20 text-red-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {submission.status}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-semibold text-[#F6F6F6] mb-1">{submission.title}</h3>
                      <p className="text-sm text-gray-400 mb-2">{submission.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{submission.location}</span>
                        <span>{submission.time}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
