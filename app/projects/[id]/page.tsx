"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useProject, useAuth, useDonations } from "@/hooks/useFirebase"
import { Project } from "@/types/database"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useStripePayment } from "@/lib/stripe-payment"
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Users,
  Target,
  TrendingUp,
  Heart,
  Share2,
  DollarSign,
  Leaf,
  Waves,
  Zap,
  Clock,
  CheckCircle,
  AlertTriangle,
  Camera,
  FileText,
  Globe,
  Activity,
  BarChart3,
  MessageSquare,
  Star,
  Award,
  Briefcase,
  TreePine,
  Thermometer,
  Wind,
  Droplets,
} from "lucide-react"

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { createDonation } = useDonations(user?.uid)
  const { project, milestones, updates, donations, loading, error } = useProject(params.id as string)
  
  const [isFavorited, setIsFavorited] = useState(false)
  const [donationAmount, setDonationAmount] = useState("")
  const [donationDialogOpen, setDonationDialogOpen] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [selectedTab, setSelectedTab] = useState("overview")
  
  const { processEnvironmentalDonation } = useStripePayment()

  useEffect(() => {
    // Firebase data is loaded through the useProject hook
    // No need for mock data anymore
  }, [params.id])

  const handleDonation = async () => {
    if (!project || !donationAmount) return

    try {
      // Process Stripe payment
      const stripeResult = await processEnvironmentalDonation({
        amount: parseFloat(donationAmount),
        donorName: user?.displayName || "Anonymous Donor",
        donorEmail: user?.email || "donor@example.com",
        projectId: project.id.toString(),
        projectName: project.title
      })

      // Create donation record in Firebase
      await createDonation({
        projectId: project.id,
        donorId: user?.uid,
        amount: parseFloat(donationAmount),
        currency: "USD",
        paymentMethod: "stripe",
        transactionId: "stripe_" + Date.now(),
        donorInfo: {
          name: user?.displayName || "Anonymous Donor",
          email: user?.email || "donor@example.com",
          anonymous: !user
        },
        receiptRequested: true,
        receiptSent: false,
        status: "completed"
      })

      alert("Thank you for your donation! Transaction recorded successfully.")
      setDonationDialogOpen(false)
      setDonationAmount("")
    } catch (error) {
      console.error("Donation error:", error)
      alert("Donation failed. Please try again.")
    }
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: project?.title,
        text: `Check out this environmental project: ${project?.title}`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("Project link copied to clipboard!")
    }
  }

  const handleComment = () => {
    if (commentText.trim()) {
      alert("Comment submitted! (In a real app, this would be saved to the database)")
      setCommentText("")
    }
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-[#0B3C5D] to-black text-[#F6F6F6] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#328CC1] mx-auto mb-4"></div>
          <p>Loading project details...</p>
        </div>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-500/20 text-green-400 border-green-500/40"
      case "in-progress": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"
      case "pending": return "bg-gray-500/20 text-gray-400 border-gray-500/40"
      default: return "bg-blue-500/20 text-blue-400 border-blue-500/40"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "reforestation": return <TreePine className="w-5 h-5" />
      case "ocean": return <Waves className="w-5 h-5" />
      case "renewable": return <Zap className="w-5 h-5" />
      default: return <Leaf className="w-5 h-5" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0B3C5D] to-black text-[#F6F6F6]">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-[#328CC1] hover:text-[#328CC1]/80 hover:bg-[#328CC1]/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              onClick={() => setIsFavorited(!isFavorited)}
              className={`${isFavorited ? "text-red-400" : "text-gray-400"} hover:text-red-400`}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? "fill-current" : ""}`} />
            </Button>
            <Button
              variant="ghost"
              onClick={handleShare}
              className="text-gray-400 hover:text-[#328CC1]"
            >
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="relative h-96 rounded-lg overflow-hidden mb-6">
              <Image
                src={project.images.hero}
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 flex items-center space-x-2">
                <Badge className={`${getStatusColor(project.status)} backdrop-blur-sm`}>
                  {getCategoryIcon(project.category)}
                  <span className="ml-1 capitalize">{project.category}</span>
                </Badge>
                <Badge className={`${getStatusColor(project.status)} backdrop-blur-sm`}>
                  <Activity className="w-4 h-4 mr-1" />
                  {project.status}
                </Badge>
              </div>
            </div>

            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#328CC1] to-[#145214] bg-clip-text text-transparent">
              {project.title}
            </h1>

            <div className="flex items-center space-x-6 text-sm text-gray-300 mb-6">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1 text-[#328CC1]" />
                {project.location.region}, {project.location.country}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1 text-[#328CC1]" />
                {project.timeline.duration}
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1 text-[#328CC1]" />
                {project.participantCount} participants
              </div>
            </div>

            <p className="text-lg text-gray-300 mb-6">{project.description}</p>
          </div>

          {/* Funding Card */}
          <div className="lg:col-span-1">
            <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Project Funding</span>
                  <DollarSign className="w-5 h-5 text-[#145214]" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Progress</span>
                    <span className="text-sm font-semibold">{Math.round((project.fundsRaised / project.fundingGoal) * 100)}%</span>
                  </div>
                  <Progress value={Math.round((project.fundsRaised / project.fundingGoal) * 100)} className="h-3 mb-2" />
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Raised: ${project.fundsRaised.toLocaleString()}</span>
                    <span className="text-[#328CC1]">Goal: ${project.fundingGoal.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#145214] mb-1">
                      ${(project.fundingGoal - project.fundsRaised).toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-400">still needed</p>
                  </div>

                  <Dialog open={donationDialogOpen} onOpenChange={setDonationDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-[#145214] hover:bg-[#145214]/80 text-white">
                        <Heart className="w-4 h-4 mr-2" />
                        Fund This Project
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-black/90 border-[#328CC1]/20">
                      <DialogHeader>
                        <DialogTitle>Support {project.title}</DialogTitle>
                        <DialogDescription>
                          Your contribution helps restore critical ecosystems and combat climate change.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="amount">Donation Amount (USD)</Label>
                          <Input
                            id="amount"
                            type="number"
                            placeholder="100"
                            value={donationAmount}
                            onChange={(e) => setDonationAmount(e.target.value)}
                            className="bg-black/40 border-[#328CC1]/20"
                          />
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setDonationAmount("25")}
                            className="flex-1 border-[#328CC1]/40 text-[#328CC1] hover:bg-[#328CC1]/10"
                          >
                            $25
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setDonationAmount("100")}
                            className="flex-1 border-[#328CC1]/40 text-[#328CC1] hover:bg-[#328CC1]/10"
                          >
                            $100
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setDonationAmount("500")}
                            className="flex-1 border-[#328CC1]/40 text-[#328CC1] hover:bg-[#328CC1]/10"
                          >
                            $500
                          </Button>
                        </div>
                        <Button
                          onClick={handleDonation}
                          disabled={!donationAmount}
                          className="w-full bg-[#145214] hover:bg-[#145214]/80"
                        >
                          Donate ${donationAmount || "0"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="text-center text-sm text-gray-400">
                  <Target className="w-4 h-4 inline mr-1" />
                  CO2 Reduction: {project.impact.co2Reduction} tons/year
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Detailed Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 bg-black/40 border border-[#328CC1]/20">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="updates">Updates</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="impact">Impact</TabsTrigger>
            <TabsTrigger value="funding">Funding</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Project Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                    {project.longDescription}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Stakeholders & Partners</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.stakeholders.map((stakeholder, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-[#328CC1]/10">
                      <Briefcase className="w-5 h-5 text-[#328CC1]" />
                      <span>{stakeholder}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Project Gallery</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {project.images.gallery.map((image, index) => (
                    <div key={index} className="relative h-32 rounded-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={`Gallery image ${index + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="milestones" className="space-y-4">
            {/* TODO: Fetch milestones from separate collection */}
            <div className="text-center text-gray-400 py-8">
              <Calendar className="w-8 h-8 mx-auto mb-2" />
              <p>Milestones will be loaded from database</p>
            </div>
          </TabsContent>
          <TabsContent value="updates" className="space-y-4">
            {/* TODO: Fetch updates from separate collection */}
            <div className="text-center text-gray-400 py-8">
              <MessageSquare className="w-8 h-8 mx-auto mb-2" />
              <p>Updates will be loaded from database</p>
            </div>
          </TabsContent>
          <TabsContent value="team" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* TODO: Fetch team members from teamMembers array */}
              <div className="col-span-full text-center text-gray-400 py-8">
                <Users className="w-8 h-8 mx-auto mb-2" />
                <p>Team members will be loaded from database</p>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="impact" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <TreePine className="w-12 h-12 text-[#145214] mx-auto mb-3" />
                  <p className="text-2xl font-bold text-[#145214] mb-1">
                    {project.impact.treesPlanted?.toLocaleString() || 0}
                  </p>
                  <p className="text-sm text-gray-400">Trees Planted</p>
                </CardContent>
              </Card>

              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Wind className="w-12 h-12 text-[#328CC1] mx-auto mb-3" />
                  <p className="text-2xl font-bold text-[#328CC1] mb-1">
                    {project.impact.co2Reduction}
                  </p>
                  <p className="text-sm text-gray-400">CO₂ Reduction</p>
                </CardContent>
              </Card>

              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Globe className="w-12 h-12 text-[#0B3C5D] mx-auto mb-3" />
                  <p className="text-2xl font-bold text-[#0B3C5D] mb-1">
                    {project.impact.areaRestored || 0}
                  </p>
                  <p className="text-sm text-gray-400">Area Restored</p>
                </CardContent>
              </Card>

              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Droplets className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-blue-400 mb-1">
                    {project.impact.waterSaved?.toLocaleString() || 0}
                  </p>
                  <p className="text-sm text-gray-400">Water Saved</p>
                </CardContent>
              </Card>

              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Star className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-yellow-400 mb-1">
                    {project.impact.biodiversityIndex || 0}/10
                  </p>
                  <p className="text-sm text-gray-400">Biodiversity Index</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="funding" className="space-y-6">
            <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Recent Funding Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* TODO: Fetch funding history from donations collection */}
                  <div className="text-center text-gray-400 py-8">
                    <DollarSign className="w-8 h-8 mx-auto mb-2" />
                    <p>Funding history will be loaded from database</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Comments Section */}
        <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageSquare className="w-5 h-5 mr-2" />
              Community Discussion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex space-x-4">
                <Textarea
                  placeholder="Share your thoughts about this project..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 bg-black/40 border-[#328CC1]/20"
                />
                <Button
                  onClick={handleComment}
                  disabled={!commentText.trim()}
                  className="bg-[#328CC1] hover:bg-[#328CC1]/80"
                >
                  Post Comment
                </Button>
              </div>
              <p className="text-sm text-gray-400">
                💬 Join the conversation about environmental impact and project updates
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
