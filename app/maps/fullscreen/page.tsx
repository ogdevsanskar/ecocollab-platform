"use client"

import React from 'react'
import InteractiveMap from '@/components/interactive-map'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Maximize2, Globe } from 'lucide-react'
import Link from 'next/link'

export default function FullScreenMapPage() {
  return (
    <div className="min-h-screen bg-[#0B1426]">
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/maps">
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-[#F6F6F6]">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Maps
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-[#F6F6F6]">Full Screen Environmental Map</h1>
              <p className="text-gray-300">Interactive real-time environmental monitoring</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="bg-[#145214]/20 text-[#145214] border-[#145214]/40">
              <Globe className="w-3 h-3 mr-1" />
              Live Data
            </Badge>
            <Badge className="bg-[#328CC1]/20 text-[#328CC1] border-[#328CC1]/40">
              <Maximize2 className="w-3 h-3 mr-1" />
              Full Screen
            </Badge>
          </div>
        </div>

        {/* Full Screen Map */}
        <Card className="bg-[#1a2332] border-[#328CC1]/20">
          <CardContent className="p-0">
            <div className="w-full h-[calc(100vh-200px)] rounded-lg overflow-hidden">
              <InteractiveMap height="calc(100vh-200px)" showControls={true} />
            </div>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="bg-[#1a2332] border-[#328CC1]/20 mt-6">
          <CardHeader>
            <CardTitle className="text-[#F6F6F6] text-lg">Map Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
              <div>
                <h4 className="font-semibold text-[#F6F6F6] mb-2">Navigation</h4>
                <ul className="space-y-1">
                  <li>• Drag to pan the map</li>
                  <li>• Scroll to zoom in/out</li>
                  <li>• Hold Shift + drag to rotate</li>
                  <li>• Hold Ctrl + drag to tilt</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-[#F6F6F6] mb-2">Interaction</h4>
                <ul className="space-y-1">
                  <li>• Click markers for details</li>
                  <li>• Use layer controls to filter</li>
                  <li>• View real-time statistics</li>
                  <li>• Hover for quick info</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-[#F6F6F6] mb-2">Data Sources</h4>
                <ul className="space-y-1">
                  <li>• Satellite imagery</li>
                  <li>• Weather stations</li>
                  <li>• Environmental sensors</li>
                  <li>• Community reports</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
