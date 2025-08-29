"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Users,
  Building2,
  GraduationCap,
  HandHeart,
  MessageSquare,
  Calendar,
  FileText,
  CheckCircle,
  Clock,
  Target,
  Plus,
  Eye,
  Filter,
  MapPin,
  TrendingUp,
  X,
  Send,
  UserCheck,
  Bookmark,
  Globe,
  DollarSign,
  Video,
  Phone,
  ExternalLink,
  Download,
  PlayCircle,
  Settings,
  Database,
  BarChart3,
  Zap,
} from "lucide-react"

export default function CollaborationPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showCreateProjectForm, setShowCreateProjectForm] = useState(false)
  const [showProjectDetailsModal, setShowProjectDetailsModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showPartnersModal, setShowPartnersModal] = useState(false)
  const [showMeetingModal, setShowMeetingModal] = useState(false)
  const [showResourceModal, setShowResourceModal] = useState(false)
  const [selectedStakeholderType, setSelectedStakeholderType] = useState(null)
  const [selectedResource, setSelectedResource] = useState(null)
  const [selectedCollaboration, setSelectedCollaboration] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [joinedCollaborations, setJoinedCollaborations] = useState(new Set())
  const [joinedChannels, setJoinedChannels] = useState(new Set())
  const [scheduledMeetings, setScheduledMeetings] = useState([])
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Urban Forest Restoration Initiative",
      description: "Community-led initiative to restore native forests in urban areas",
      detailedDescription: "A comprehensive project aimed at restoring native forest ecosystems within urban environments through community engagement, scientific research, and sustainable forestry practices. This initiative focuses on planting native species, removing invasive plants, and creating educational programs for local communities.",
      location: "Seattle, WA",
      category: "restoration",
      objectives: "• Plant 10,000 native trees across 5 urban parks\n• Remove invasive species from 50 acres of urban forest\n• Train 200 community volunteers in restoration techniques\n• Establish 3 permanent monitoring sites",
      timeline: "24 months",
      budget: "$125,000",
      requiredSkills: "Forestry expertise, community engagement experience, ecological monitoring, volunteer coordination, environmental education",
      expectedOutcome: "Restoration of 50 acres of urban forest, improved biodiversity, reduced urban heat island effect, and enhanced community environmental awareness",
      contact: "restoration@urbanforest.org",
      status: "Active",
      progress: 35,
      startDate: "2024-03-01",
      participants: {
        governments: 1,
        universities: 2,
        ngos: 3,
        communities: 8,
      },
      funding: "$125,000",
      createdAt: "2024-03-01T00:00:00.000Z"
    }
  ])
  const [projectFormData, setProjectFormData] = useState({
    title: '',
    description: '',
    detailedDescription: '',
    location: '',
    category: '',
    objectives: '',
    timeline: '',
    budget: '',
    requiredSkills: '',
    expectedOutcome: '',
    contact: ''
  })
  const [collaborations, setCollaborations] = useState([
    {
      id: 1,
      title: "Global Ocean Cleanup Initiative",
      description: "Multi-national effort to reduce marine plastic pollution",
      status: "Active",
      participants: {
        governments: 3,
        universities: 5,
        ngos: 8,
        communities: 12,
      },
      progress: 65,
      startDate: "2024-01-15",
      location: "Pacific Ocean",
      funding: "$2.4M",
      detailedDescription: "A comprehensive initiative involving multiple stakeholders to address marine plastic pollution through innovative cleanup technologies, policy advocacy, and community engagement programs.",
      objectives: [
        "Remove 50,000 tons of plastic waste from Pacific Ocean",
        "Develop sustainable cleanup technologies",
        "Establish marine protection policies",
        "Engage 100+ coastal communities"
      ],
      timeline: "24 months",
      contact: "ocean.cleanup@coalition.org",
      requirements: "Marine biology expertise, policy advocacy experience, community outreach capabilities"
    },
    {
      id: 2,
      title: "Amazon Rainforest Monitoring Network",
      description: "Collaborative deforestation tracking and prevention",
      status: "Planning",
      participants: {
        governments: 2,
        universities: 7,
        ngos: 4,
        communities: 15,
      },
      progress: 25,
      startDate: "2024-03-01",
      location: "Amazon Basin",
      funding: "$1.8M",
      detailedDescription: "A technology-driven approach to monitor and prevent deforestation using satellite imagery, AI analysis, and ground-based verification teams.",
      objectives: [
        "Monitor 500,000 hectares of rainforest",
        "Prevent illegal logging activities",
        "Support indigenous communities",
        "Develop early warning systems"
      ],
      timeline: "36 months",
      contact: "amazon.watch@forestguard.org",
      requirements: "Remote sensing expertise, AI/ML capabilities, indigenous community relations"
    },
    {
      id: 3,
      title: "Urban Biodiversity Conservation",
      description: "City-wide ecosystem protection and restoration",
      status: "Active",
      participants: {
        governments: 1,
        universities: 3,
        ngos: 6,
        communities: 8,
      },
      progress: 80,
      startDate: "2023-11-20",
      location: "Singapore",
      funding: "$950K",
      detailedDescription: "An urban conservation project focused on protecting and restoring biodiversity within metropolitan areas through green corridors, native species reintroduction, and citizen science programs.",
      objectives: [
        "Create 15 km of green corridors",
        "Reintroduce 50 native species",
        "Engage 10,000 citizens in monitoring",
        "Establish urban wildlife habitats"
      ],
      timeline: "18 months",
      contact: "urban.biodiversity@singapore.gov.sg",
      requirements: "Urban planning expertise, biodiversity knowledge, community engagement skills"
    },
  ])

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    detailedDescription: "",
    location: "",
    category: "",
    fundingRequired: "",
    timeline: "",
    stakeholderTypes: [],
    objectives: "",
    requirements: "",
    contact: ""
  })

  // Partners data for each stakeholder type
  const partnersData = {
    Government: [
      {
        id: 1,
        name: "Environmental Protection Agency",
        description: "Leading government agency for environmental protection and regulation",
        location: "Washington, DC",
        projects: 12,
        expertise: ["Policy Development", "Regulatory Compliance", "Environmental Monitoring"],
        contact: "partnerships@epa.gov",
        website: "https://epa.gov",
        established: "1970"
      },
      {
        id: 2,
        name: "Ministry of Environment Singapore",
        description: "National environmental regulatory body for sustainable development",
        location: "Singapore",
        projects: 8,
        expertise: ["Urban Planning", "Waste Management", "Climate Policy"],
        contact: "collaboration@mewr.gov.sg",
        website: "https://mewr.gov.sg",
        established: "1972"
      },
      {
        id: 3,
        name: "European Environment Agency",
        description: "EU agency providing environmental information and assessments",
        location: "Copenhagen, Denmark",
        projects: 15,
        expertise: ["Climate Data", "Policy Assessment", "EU Regulations"],
        contact: "info@eea.europa.eu",
        website: "https://eea.europa.eu",
        established: "1990"
      }
    ],
    Academic: [
      {
        id: 1,
        name: "Marine Research Institute",
        description: "Premier research institution focused on marine ecosystem conservation",
        location: "Woods Hole, MA",
        projects: 8,
        expertise: ["Marine Biology", "Ocean Technology", "Climate Science"],
        contact: "partnerships@whoi.edu",
        website: "https://whoi.edu",
        established: "1930"
      },
      {
        id: 2,
        name: "Stanford Environmental Institute",
        description: "Interdisciplinary research on environmental challenges",
        location: "Stanford, CA",
        projects: 14,
        expertise: ["Renewable Energy", "Environmental Policy", "Sustainability Science"],
        contact: "woods-institute@stanford.edu",
        website: "https://woods.stanford.edu",
        established: "2004"
      },
      {
        id: 3,
        name: "Cambridge Conservation Initiative",
        description: "Collaborative conservation research and action",
        location: "Cambridge, UK",
        projects: 11,
        expertise: ["Biodiversity Conservation", "Ecosystem Services", "Conservation Technology"],
        contact: "info@conservation.cam.ac.uk",
        website: "https://conservation.cam.ac.uk",
        established: "2007"
      }
    ],
    NGO: [
      {
        id: 1,
        name: "Global Forest Alliance",
        description: "International NGO dedicated to forest conservation and restoration",
        location: "Geneva, Switzerland",
        projects: 15,
        expertise: ["Forest Restoration", "Community Engagement", "Policy Advocacy"],
        contact: "partnerships@forestalliance.org",
        website: "https://forestalliance.org",
        established: "1995"
      },
      {
        id: 2,
        name: "Ocean Conservation Society",
        description: "Marine protection through science and community action",
        location: "San Francisco, CA",
        projects: 9,
        expertise: ["Marine Protection", "Plastic Pollution", "Coastal Communities"],
        contact: "collaborate@oceansociety.org",
        website: "https://oceansociety.org",
        established: "1988"
      },
      {
        id: 3,
        name: "Climate Action Network",
        description: "Global network driving climate action and policy change",
        location: "Bonn, Germany",
        projects: 22,
        expertise: ["Climate Policy", "Renewable Energy", "Community Mobilization"],
        contact: "partnerships@climatenetwork.org",
        website: "https://climatenetwork.org",
        established: "1989"
      }
    ],
    Community: [
      {
        id: 1,
        name: "Amazon Indigenous Council",
        description: "Coalition of indigenous communities protecting rainforest territories",
        location: "Manaus, Brazil",
        projects: 6,
        expertise: ["Traditional Knowledge", "Forest Protection", "Community Rights"],
        contact: "council@amazonindigenous.org",
        website: "https://amazonindigenous.org",
        established: "2001"
      },
      {
        id: 2,
        name: "Pacific Island Climate Network",
        description: "Community-led climate adaptation and resilience initiatives",
        location: "Suva, Fiji",
        projects: 12,
        expertise: ["Climate Adaptation", "Coastal Management", "Traditional Practices"],
        contact: "network@pacificclimate.org",
        website: "https://pacificclimate.org",
        established: "2009"
      },
      {
        id: 3,
        name: "Urban Green Communities",
        description: "City-based environmental action and sustainability programs",
        location: "Multiple Cities",
        projects: 18,
        expertise: ["Urban Gardening", "Waste Reduction", "Community Education"],
        contact: "connect@urbangreen.org",
        website: "https://urbangreen.org",
        established: "2012"
      }
    ]
  }

  // Resources data
  const resourcesData = {
    documentation: {
      title: "Collaboration Documentation",
      items: [
        {
          id: 1,
          title: "Collaboration Framework Guide",
          description: "Comprehensive guide for setting up multi-stakeholder environmental collaborations",
          type: "PDF",
          size: "2.4 MB",
          downloadUrl: "/docs/collaboration-framework.pdf",
          lastUpdated: "2024-08-15"
        },
        {
          id: 2,
          title: "Best Practices Manual",
          description: "Proven strategies and methodologies for successful environmental partnerships",
          type: "PDF",
          size: "1.8 MB",
          downloadUrl: "/docs/best-practices.pdf",
          lastUpdated: "2024-08-10"
        },
        {
          id: 3,
          title: "Legal Framework Templates",
          description: "Ready-to-use legal templates for collaboration agreements",
          type: "ZIP",
          size: "3.2 MB",
          downloadUrl: "/docs/legal-templates.zip",
          lastUpdated: "2024-08-01"
        },
        {
          id: 4,
          title: "Impact Measurement Toolkit",
          description: "Tools and metrics for measuring collaboration impact and success",
          type: "PDF",
          size: "2.1 MB",
          downloadUrl: "/docs/impact-toolkit.pdf",
          lastUpdated: "2024-07-28"
        }
      ]
    },
    communication: {
      title: "Communication Channels",
      channels: [
        {
          id: 1,
          name: "General Collaboration Hub",
          description: "Main discussion channel for all collaboration topics",
          platform: "Slack",
          members: 1247,
          category: "general",
          joinUrl: "https://ecocollaboration.slack.com/channels/general"
        },
        {
          id: 2,
          name: "Marine Conservation Network",
          description: "Focused discussions on ocean and marine protection initiatives",
          platform: "Discord",
          members: 892,
          category: "marine",
          joinUrl: "https://discord.gg/marine-conservation"
        },
        {
          id: 3,
          name: "Forest Protection Alliance",
          description: "Coordination channel for forest conservation projects",
          platform: "Microsoft Teams",
          members: 673,
          category: "forest",
          joinUrl: "https://teams.microsoft.com/forest-protection"
        },
        {
          id: 4,
          name: "Climate Action Coordination",
          description: "Strategic planning and coordination for climate initiatives",
          platform: "Slack",
          members: 1056,
          category: "climate",
          joinUrl: "https://climateaction.slack.com/channels/coordination"
        }
      ]
    },
    tools: {
      title: "Project Management Tools",
      platforms: [
        {
          id: 1,
          name: "EcoProject Manager",
          description: "Specialized project management platform for environmental collaborations",
          features: ["Task Management", "Resource Tracking", "Impact Metrics", "Stakeholder Communication"],
          pricing: "Free for NGOs",
          launchUrl: "https://ecoprojectmanager.com/dashboard",
          category: "project-management"
        },
        {
          id: 2,
          name: "Collaboration Analytics",
          description: "Advanced analytics and reporting for collaboration effectiveness",
          features: ["Performance Dashboards", "Impact Analysis", "Stakeholder Insights", "Progress Tracking"],
          pricing: "$50/month per organization",
          launchUrl: "https://collab-analytics.com/login",
          category: "analytics"
        },
        {
          id: 3,
          name: "Environmental Data Hub",
          description: "Centralized platform for sharing environmental data and research",
          features: ["Data Repository", "API Access", "Visualization Tools", "Collaborative Research"],
          pricing: "Usage-based",
          launchUrl: "https://envdatahub.org/platform",
          category: "data-management"
        },
        {
          id: 4,
          name: "Impact Measurement Suite",
          description: "Comprehensive tools for measuring and reporting environmental impact",
          features: ["Impact Tracking", "Report Generation", "Certification Support", "Audit Tools"],
          pricing: "$25/month per project",
          launchUrl: "https://impactmeasurement.com/suite",
          category: "measurement"
        }
      ]
    }
  }

  const collaborationStats = {
    activeCollaborations: collaborations.length,
    stakeholderTypes: 4,
    ongoingProjects: collaborations.filter(c => c.status === "Active").length,
    completedProjects: 8,
  }

  const stakeholderTypes = [
    { type: "Government", count: 15, icon: Building2, color: "#0B3C5D" },
    { type: "Academic", count: 28, icon: GraduationCap, color: "#328CC1" },
    { type: "NGO", count: 34, icon: HandHeart, color: "#145214" },
    { type: "Community", count: 67, icon: Users, color: "#328CC1" },
  ]

  const handleCreateCollaboration = () => {
    setShowCreateForm(true)
  }

  const handleSubmitForm = (e) => {
    e.preventDefault()
    
    // Create new collaboration object
    const newCollaboration = {
      id: collaborations.length + 1,
      title: formData.title,
      description: formData.description,
      detailedDescription: formData.detailedDescription,
      status: "Planning",
      participants: {
        governments: 0,
        universities: 0,
        ngos: 0,
        communities: 0,
      },
      progress: 0,
      startDate: new Date().toISOString().split('T')[0],
      location: formData.location,
      funding: formData.fundingRequired,
      objectives: formData.objectives.split('\n').filter(obj => obj.trim()),
      timeline: formData.timeline,
      contact: formData.contact,
      requirements: formData.requirements
    }
    
    // Add to collaborations list
    setCollaborations([newCollaboration, ...collaborations])
    
    // Reset form and close modal
    setFormData({
      title: "",
      description: "",
      detailedDescription: "",
      location: "",
      category: "",
      fundingRequired: "",
      timeline: "",
      stakeholderTypes: [],
      objectives: "",
      requirements: "",
      contact: ""
    })
    setShowCreateForm(false)
    
    // Show success message
    alert("Collaboration created successfully! Your proposal is now under review.")
  }

  const handleViewDetails = (collaboration) => {
    setSelectedCollaboration(collaboration)
    setShowDetailsModal(true)
  }

  const handleJoinCollaboration = (collaborationId) => {
    if (joinedCollaborations.has(collaborationId)) {
      alert("You are already part of this collaboration!")
      return
    }
    
    setJoinedCollaborations(new Set([...joinedCollaborations, collaborationId]))
    
    // Update participant count (assuming user is from NGO category)
    setCollaborations(prev => prev.map(collab => 
      collab.id === collaborationId 
        ? { ...collab, participants: { ...collab.participants, ngos: collab.participants.ngos + 1 } }
        : collab
    ))
    
    alert("Successfully joined the collaboration! You will receive further instructions via email.")
  }

  // New handler functions for enhanced functionality
  const handleViewPartners = (stakeholderType) => {
    setSelectedStakeholderType(stakeholderType)
    setShowPartnersModal(true)
  }

  const handleViewDocs = (resource) => {
    setSelectedResource(resource)
    setShowResourceModal(true)
  }

  const handleJoinChannel = (channel) => {
    if (joinedChannels.has(channel.id)) {
      alert(`You are already a member of ${channel.name}!`)
      return
    }
    
    setJoinedChannels(new Set([...joinedChannels, channel.id]))
    alert(`Successfully joined ${channel.name}! You will receive an invitation link shortly.`)
  }

  const handleLaunchTool = (tool) => {
    alert(`Launching ${tool.name}... You will be redirected to ${tool.launchUrl}`)
    // In a real implementation, this would redirect to the tool
    window.open(tool.launchUrl, '_blank')
  }

  const handleScheduleMeeting = (meetingData) => {
    const newMeeting = {
      id: scheduledMeetings.length + 1,
      ...meetingData,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    }
    setScheduledMeetings([...scheduledMeetings, newMeeting])
    setShowMeetingModal(false)
    alert(`Meeting "${meetingData.title}" scheduled successfully!`)
  }

  // Project management handlers
  const handleCreateProject = () => {
    setShowCreateProjectForm(true)
  }

  const handleProjectSubmit = (e) => {
    e.preventDefault()
    const newProject = {
      id: projects.length + 1,
      ...projectFormData,
      status: "Active",
      progress: 5,
      startDate: new Date().toISOString().split('T')[0],
      participants: {
        governments: 0,
        universities: 0,
        ngos: 1, // Creator is assumed to be from NGO
        communities: 0,
      },
      funding: projectFormData.budget,
      createdAt: new Date().toISOString()
    }
    setProjects([...projects, newProject])
    setProjectFormData({
      title: '',
      description: '',
      detailedDescription: '',
      location: '',
      category: '',
      objectives: '',
      timeline: '',
      budget: '',
      requiredSkills: '',
      expectedOutcome: '',
      contact: ''
    })
    setShowCreateProjectForm(false)
    alert("Project created successfully! It will be reviewed and added to the active projects.")
  }

  const handleViewProjectDetails = (project) => {
    setSelectedProject(project)
    setShowProjectDetailsModal(true)
  }

  const handleJoinProject = (projectId) => {
    if (joinedCollaborations.has(projectId)) {
      alert("You are already part of this project!")
      return
    }
    
    setJoinedCollaborations(new Set([...joinedCollaborations, projectId]))
    
    // Update participant count
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { ...project, participants: { ...project.participants, ngos: project.participants.ngos + 1 } }
        : project
    ))
    
    alert("Successfully joined the project! You will receive further instructions via email.")
  }

  const activeCollaborations = collaborations

  const recentActivities = [
    {
      id: 1,
      type: "meeting",
      title: "Ocean Cleanup Strategy Meeting",
      organization: "Marine Conservation Alliance",
      time: "2 hours ago",
      participants: 15,
    },
    {
      id: 2,
      type: "proposal",
      title: "New Coral Restoration Proposal",
      organization: "Pacific Research Institute",
      time: "4 hours ago",
      participants: 8,
    },
    {
      id: 3,
      type: "milestone",
      title: "Amazon Monitoring Phase 1 Complete",
      organization: "Forest Protection Coalition",
      time: "1 day ago",
      participants: 23,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#0B3C5D] to-[#0A0A0A] text-[#F6F6F6]">
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Multi-Stakeholder Collaboration Portal</h1>
          <p className="text-gray-300">
            Unite governments, academic institutions, NGOs, and local communities for environmental action
          </p>
        </div>

        {/* Collaboration Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#328CC1]">Active Collaborations</p>
                  <p className="text-2xl font-bold">{collaborationStats.activeCollaborations}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-[#145214]" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#328CC1]">Stakeholder Types</p>
                  <p className="text-2xl font-bold">{collaborationStats.stakeholderTypes}</p>
                </div>
                <Users className="w-8 h-8 text-[#145214]" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#328CC1]">Ongoing Projects</p>
                  <p className="text-2xl font-bold">{collaborationStats.ongoingProjects}</p>
                </div>
                <Clock className="w-8 h-8 text-[#145214]" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#328CC1]">Completed Projects</p>
                  <p className="text-2xl font-bold">{collaborationStats.completedProjects}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-[#145214]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Collaboration Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-black/40 border border-[#328CC1]/20">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="stakeholders">Stakeholders</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="meetings">Meetings</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Active Collaborations */}
              <div className="lg:col-span-2">
                <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Active Collaborative Projects</CardTitle>
                      <Button 
                        className="bg-[#145214] hover:bg-[#145214]/80"
                        onClick={handleCreateCollaboration}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Create Collaboration
                      </Button>
                    </div>
                    <CardDescription>Multi-stakeholder environmental initiatives</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {activeCollaborations.map((collaboration) => (
                        <div key={collaboration.id} className="p-4 bg-black/20 rounded-lg border border-[#328CC1]/10">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-medium">{collaboration.title}</h4>
                              <p className="text-sm text-gray-300">{collaboration.description}</p>
                              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-400">
                                <span className="flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {collaboration.location}
                                </span>
                                <span className="flex items-center">
                                  <Calendar className="w-3 h-3 mr-1" />
                                  Started {collaboration.startDate}
                                </span>
                                <span className="flex items-center">
                                  <TrendingUp className="w-3 h-3 mr-1" />
                                  {collaboration.funding}
                                </span>
                              </div>
                            </div>
                            <Badge
                              className={
                                collaboration.status === "Active"
                                  ? "bg-[#145214]"
                                  : collaboration.status === "Planning"
                                    ? "bg-orange-600"
                                    : "bg-gray-600"
                              }
                            >
                              {collaboration.status}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm mb-3">
                            <div className="flex items-center space-x-1">
                              <Building2 className="w-4 h-4 text-[#0B3C5D]" />
                              <span>{collaboration.participants.governments} Governments</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <GraduationCap className="w-4 h-4 text-[#328CC1]" />
                              <span>{collaboration.participants.universities} Universities</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <HandHeart className="w-4 h-4 text-[#145214]" />
                              <span>{collaboration.participants.ngos} NGOs</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4 text-[#328CC1]" />
                              <span>{collaboration.participants.communities} Communities</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex-1 mr-4">
                              <div className="flex justify-between text-xs mb-1">
                                <span>Progress</span>
                                <span>{collaboration.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-700 rounded-full h-2">
                                <div
                                  className="bg-[#145214] h-2 rounded-full transition-all duration-300"
                                  data-progress={collaboration.progress}
                                  ref={(el) => {
                                    if (el) el.style.width = `${collaboration.progress}%`;
                                  }}
                                ></div>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="border-[#328CC1]/40 bg-transparent"
                                onClick={() => handleViewDetails(collaboration)}
                              >
                                <FileText className="w-4 h-4 mr-1" />
                                Details
                              </Button>
                              <Button 
                                size="sm" 
                                className={`${
                                  joinedCollaborations.has(collaboration.id) 
                                    ? "bg-green-600 hover:bg-green-700" 
                                    : "bg-[#145214] hover:bg-[#145214]/80"
                                }`}
                                onClick={() => handleJoinCollaboration(collaboration.id)}
                              >
                                {joinedCollaborations.has(collaboration.id) ? (
                                  <>
                                    <UserCheck className="w-4 h-4 mr-1" />
                                    Joined
                                  </>
                                ) : (
                                  <>
                                    <MessageSquare className="w-4 h-4 mr-1" />
                                    Join
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <div>
                <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest collaboration updates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity) => (
                        <div key={activity.id} className="p-3 bg-black/20 rounded-lg border border-[#328CC1]/10">
                          <div className="flex items-start space-x-3">
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                activity.type === "meeting"
                                  ? "bg-[#328CC1]/20"
                                  : activity.type === "proposal"
                                    ? "bg-[#145214]/20"
                                    : "bg-orange-600/20"
                              }`}
                            >
                              {activity.type === "meeting" ? (
                                <Calendar className="w-4 h-4 text-[#328CC1]" />
                              ) : activity.type === "proposal" ? (
                                <FileText className="w-4 h-4 text-[#145214]" />
                              ) : (
                                <CheckCircle className="w-4 h-4 text-orange-500" />
                              )}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-medium text-sm">{activity.title}</h5>
                              <p className="text-xs text-gray-300">{activity.organization}</p>
                              <div className="flex items-center justify-between mt-2">
                                <span className="text-xs text-gray-400">{activity.time}</span>
                                <span className="text-xs text-[#328CC1]">{activity.participants} participants</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="stakeholders" className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Stakeholder Network</h3>
                <div className="flex items-center space-x-4">
                  <Input placeholder="Search organizations..." className="max-w-sm bg-black/40 border-[#328CC1]/20" />
                  <Button variant="outline" className="border-[#328CC1]/20 bg-transparent">
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Stakeholder Types Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stakeholderTypes.map((stakeholder) => {
                  const IconComponent = stakeholder.icon
                  return (
                    <Card
                      key={stakeholder.type}
                      className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm hover:bg-black/60 transition-all duration-300"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center opacity-80"
                            ref={(el) => {
                              if (el) el.style.backgroundColor = `${stakeholder.color}20`;
                            }}
                          >
                            <IconComponent 
                              className="w-5 h-5" 
                              ref={(el) => {
                                if (el) el.style.color = stakeholder.color;
                              }}
                            />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{stakeholder.type}</CardTitle>
                            <CardDescription>{stakeholder.count} organizations</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Button 
                          className="w-full bg-[#328CC1]/20 hover:bg-[#328CC1]/30 border border-[#328CC1]/40"
                          onClick={() => handleViewPartners(stakeholder.type)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Partners
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Featured Organizations */}
              <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Featured Organizations</CardTitle>
                  <CardDescription>Leading partners in environmental collaboration</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="p-4 bg-black/20 rounded-lg border border-[#328CC1]/10">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-[#0B3C5D]/20 rounded-lg flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-[#0B3C5D]" />
                        </div>
                        <div>
                          <h4 className="font-medium">Environmental Protection Agency</h4>
                          <p className="text-xs text-gray-300">Government</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-300 mb-3">
                        Leading government agency for environmental protection and regulation.
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="border-[#0B3C5D]/40 text-[#0B3C5D]">
                          12 Projects
                        </Badge>
                        <Button size="sm" variant="ghost" className="text-[#328CC1]">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Connect
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 bg-black/20 rounded-lg border border-[#328CC1]/10">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-[#328CC1]/20 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-5 h-5 text-[#328CC1]" />
                        </div>
                        <div>
                          <h4 className="font-medium">Marine Research Institute</h4>
                          <p className="text-xs text-gray-300">Academic</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-300 mb-3">
                        Premier research institution focused on marine ecosystem conservation.
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="border-[#328CC1]/40 text-[#328CC1]">
                          8 Projects
                        </Badge>
                        <Button size="sm" variant="ghost" className="text-[#328CC1]">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Connect
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 bg-black/20 rounded-lg border border-[#328CC1]/10">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-[#145214]/20 rounded-lg flex items-center justify-center">
                          <HandHeart className="w-5 h-5 text-[#145214]" />
                        </div>
                        <div>
                          <h4 className="font-medium">Global Forest Alliance</h4>
                          <p className="text-xs text-gray-300">NGO</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-300 mb-3">
                        International NGO dedicated to forest conservation and restoration.
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="border-[#145214]/40 text-[#145214]">
                          15 Projects
                        </Badge>
                        <Button size="sm" variant="ghost" className="text-[#328CC1]">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Connect
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="projects" className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Collaborative Projects</h3>
                <div className="flex items-center space-x-4">
                  <Input placeholder="Search projects..." className="max-w-sm bg-black/40 border-[#328CC1]/20" />
                  <Button 
                    className="bg-[#145214] hover:bg-[#145214]/80"
                    onClick={handleCreateProject}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Project
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {projects.length > 0 ? projects.map((project) => (
                  <Card
                    key={project.id}
                    className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm hover:bg-black/60 transition-all duration-300"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{project.title}</CardTitle>
                          <CardDescription className="mt-1">{project.description}</CardDescription>
                        </div>
                        <Badge
                          className={
                            project.status === "Active"
                              ? "bg-[#145214]"
                              : project.status === "Planning"
                                ? "bg-orange-600"
                                : "bg-gray-600"
                          }
                        >
                          {project.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-[#328CC1]" />
                            <span>{project.location}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <TrendingUp className="w-4 h-4 text-[#145214]" />
                            <span>{project.funding || project.budget}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center space-x-1">
                            <Building2 className="w-3 h-3 text-[#0B3C5D]" />
                            <span>{project.participants.governments} Gov</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <GraduationCap className="w-3 h-3 text-[#328CC1]" />
                            <span>{project.participants.universities} Uni</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <HandHeart className="w-3 h-3 text-[#145214]" />
                            <span>{project.participants.ngos} NGO</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3 text-[#328CC1]" />
                            <span>{project.participants.communities} Com</span>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Progress</span>
                            <span>{project.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-[#145214] h-2 rounded-full transition-all duration-300"
                              data-progress={project.progress}
                              ref={(el) => {
                                if (el) el.style.width = `${project.progress}%`;
                              }}
                            ></div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-[#328CC1]/40 bg-transparent"
                            onClick={() => handleViewProjectDetails(project)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View Details
                          </Button>
                          <Button 
                            size="sm" 
                            className={`${
                              joinedCollaborations.has(project.id) 
                                ? "bg-green-600 hover:bg-green-700" 
                                : "bg-[#145214] hover:bg-[#145214]/80"
                            }`}
                            onClick={() => handleJoinProject(project.id)}
                          >
                            {joinedCollaborations.has(project.id) ? (
                              <>
                                <UserCheck className="w-4 h-4 mr-1" />
                                Joined
                              </>
                            ) : (
                              <>
                                <MessageSquare className="w-4 h-4 mr-1" />
                                Join Project
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )) : (
                  <div className="lg:col-span-2 text-center py-12">
                    <div className="bg-black/20 rounded-lg p-8 border border-[#328CC1]/20">
                      <Target className="w-16 h-16 text-[#328CC1] mx-auto mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No Projects Yet</h3>
                      <p className="text-gray-300 mb-4">
                        Create your first environmental collaboration project to get started
                      </p>
                      <Button 
                        className="bg-[#145214] hover:bg-[#145214]/80"
                        onClick={handleCreateProject}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Create First Project
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="meetings" className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Collaboration Meetings</h3>
                <Button 
                  className="bg-[#145214] hover:bg-[#145214]/80"
                  onClick={() => setShowMeetingModal(true)}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Meeting
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle>Upcoming Meetings</CardTitle>
                      <CardDescription>Scheduled collaboration sessions</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 bg-black/20 rounded-lg border border-[#328CC1]/10">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-medium">Ocean Cleanup Strategy Session</h4>
                              <p className="text-sm text-gray-300">Quarterly planning meeting for marine initiatives</p>
                            </div>
                            <Badge className="bg-[#328CC1]">Tomorrow</Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                            <span>10:00 AM - 12:00 PM UTC</span>
                            <span>•</span>
                            <span>Virtual Meeting</span>
                            <span>•</span>
                            <span>25 participants</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="flex -space-x-2">
                                <div className="w-6 h-6 bg-[#0B3C5D] rounded-full border-2 border-black"></div>
                                <div className="w-6 h-6 bg-[#328CC1] rounded-full border-2 border-black"></div>
                                <div className="w-6 h-6 bg-[#145214] rounded-full border-2 border-black"></div>
                              </div>
                              <span className="text-xs text-gray-400">Multi-stakeholder</span>
                            </div>
                            <Button size="sm" className="bg-[#145214] hover:bg-[#145214]/80">
                              Join Meeting
                            </Button>
                          </div>
                        </div>

                        <div className="p-4 bg-black/20 rounded-lg border border-[#328CC1]/10">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-medium">Amazon Monitoring Review</h4>
                              <p className="text-sm text-gray-300">Monthly progress review and data analysis</p>
                            </div>
                            <Badge variant="outline" className="border-gray-500">
                              Next Week
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                            <span>2:00 PM - 4:00 PM UTC</span>
                            <span>•</span>
                            <span>Hybrid Meeting</span>
                            <span>•</span>
                            <span>18 participants</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="flex -space-x-2">
                                <div className="w-6 h-6 bg-[#0B3C5D] rounded-full border-2 border-black"></div>
                                <div className="w-6 h-6 bg-[#328CC1] rounded-full border-2 border-black"></div>
                              </div>
                              <span className="text-xs text-gray-400">Gov + Academic</span>
                            </div>
                            <Button size="sm" variant="outline" className="border-[#328CC1]/40 bg-transparent">
                              Set Reminder
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle>Meeting Calendar</CardTitle>
                      <CardDescription>This month&apos;s schedule</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="p-3 bg-[#328CC1]/10 rounded-lg border border-[#328CC1]/20">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Today</span>
                            <span className="text-xs text-[#328CC1]">2 meetings</span>
                          </div>
                        </div>
                        <div className="p-3 bg-[#145214]/10 rounded-lg border border-[#145214]/20">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Tomorrow</span>
                            <span className="text-xs text-[#145214]">1 meeting</span>
                          </div>
                        </div>
                        <div className="p-3 bg-black/20 rounded-lg border border-gray-600/20">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">This Week</span>
                            <span className="text-xs text-gray-400">5 meetings</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Real-time Meeting Options */}
              <Card className="bg-black/40 border-[#145214]/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Video className="w-5 h-5 text-[#145214]" />
                    <span>Start Instant Meeting</span>
                  </CardTitle>
                  <CardDescription>Launch real-time collaboration sessions immediately</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Button 
                      className="bg-[#145214]/20 hover:bg-[#145214]/30 border border-[#145214]/40 h-auto p-4 flex flex-col space-y-2"
                      onClick={() => {
                        alert("Starting video conference... You'll be redirected to the meeting room.")
                        // In real implementation, this would start a video call
                      }}
                    >
                      <Video className="w-6 h-6" />
                      <span className="text-sm">Video Conference</span>
                    </Button>
                    
                    <Button 
                      className="bg-[#328CC1]/20 hover:bg-[#328CC1]/30 border border-[#328CC1]/40 h-auto p-4 flex flex-col space-y-2"
                      onClick={() => {
                        alert("Starting audio call... Please wait while we connect you.")
                        // In real implementation, this would start an audio call
                      }}
                    >
                      <Phone className="w-6 h-6" />
                      <span className="text-sm">Audio Call</span>
                    </Button>
                    
                    <Button 
                      className="bg-[#0B3C5D]/20 hover:bg-[#0B3C5D]/30 border border-[#0B3C5D]/40 h-auto p-4 flex flex-col space-y-2"
                      onClick={() => {
                        alert("Starting screen sharing session... Preparing your workspace.")
                        // In real implementation, this would start screen sharing
                      }}
                    >
                      <Settings className="w-6 h-6" />
                      <span className="text-sm">Screen Share</span>
                    </Button>
                    
                    <Button 
                      className="bg-purple-600/20 hover:bg-purple-600/30 border border-purple-600/40 h-auto p-4 flex flex-col space-y-2"
                      onClick={() => {
                        alert("Creating breakout rooms... Setting up collaborative spaces.")
                        // In real implementation, this would create breakout rooms
                      }}
                    >
                      <Users className="w-6 h-6" />
                      <span className="text-sm">Breakout Rooms</span>
                    </Button>
                  </div>
                  
                  <div className="mt-4 p-3 bg-[#145214]/10 rounded-lg border border-[#145214]/20">
                    <div className="flex items-center space-x-2 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Real-time collaboration enabled • {Math.floor(Math.random() * 50) + 20} users online</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="resources" className="mt-6">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Collaboration Resources</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-[#328CC1]" />
                      <span>Documentation</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-300 mb-4">
                      Access collaboration guidelines, templates, and best practices.
                    </p>
                    <Button 
                      className="w-full bg-[#328CC1]/20 hover:bg-[#328CC1]/30 border border-[#328CC1]/40"
                      onClick={() => handleViewDocs({ type: 'documentation' })}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      View Docs
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageSquare className="w-5 h-5 text-[#145214]" />
                      <span>Communication</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-300 mb-4">Join discussion channels and collaboration workspaces.</p>
                    <Button 
                      className="w-full bg-[#145214]/20 hover:bg-[#145214]/30 border border-[#145214]/40"
                      onClick={() => handleViewDocs({ type: 'communication' })}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Join Channels
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-black/40 border-[#328CC1]/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5 text-[#328CC1]" />
                      <span>Project Tools</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-300 mb-4">Access project management and collaboration tools.</p>
                    <Button 
                      className="w-full bg-[#328CC1]/20 hover:bg-[#328CC1]/30 border border-[#328CC1]/40"
                      onClick={() => handleViewDocs({ type: 'tools' })}
                    >
                      <Target className="w-4 h-4 mr-2" />
                      Launch Tools
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Create Collaboration Modal */}
        <Dialog open={showCreateForm} onOpenChange={setShowCreateForm}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0A0A0A] border-[#328CC1]/20">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-[#F6F6F6]">
                Create New Collaboration
              </DialogTitle>
              <DialogDescription className="text-gray-300">
                Propose a new multi-stakeholder environmental collaboration project
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmitForm} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-[#F6F6F6]">Project Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Enter collaboration title"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-[#F6F6F6]">Location *</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="Project location"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-[#F6F6F6]">Short Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Brief description of the collaboration"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-20"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="detailedDescription" className="text-[#F6F6F6]">Detailed Description *</Label>
                <Textarea
                  id="detailedDescription"
                  value={formData.detailedDescription}
                  onChange={(e) => setFormData({...formData, detailedDescription: e.target.value})}
                  placeholder="Comprehensive description of the project, its goals, and methodology"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-32"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-[#F6F6F6]">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                    <SelectTrigger className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0A0A0A] border-[#328CC1]/20">
                      <SelectItem value="marine">Marine Conservation</SelectItem>
                      <SelectItem value="forest">Forest Protection</SelectItem>
                      <SelectItem value="urban">Urban Sustainability</SelectItem>
                      <SelectItem value="climate">Climate Action</SelectItem>
                      <SelectItem value="biodiversity">Biodiversity Conservation</SelectItem>
                      <SelectItem value="pollution">Pollution Control</SelectItem>
                      <SelectItem value="renewable">Renewable Energy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fundingRequired" className="text-[#F6F6F6]">Funding Required</Label>
                  <Input
                    id="fundingRequired"
                    value={formData.fundingRequired}
                    onChange={(e) => setFormData({...formData, fundingRequired: e.target.value})}
                    placeholder="e.g., $500K"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeline" className="text-[#F6F6F6]">Timeline *</Label>
                  <Input
                    id="timeline"
                    value={formData.timeline}
                    onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                    placeholder="e.g., 18 months"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="objectives" className="text-[#F6F6F6]">Project Objectives *</Label>
                <Textarea
                  id="objectives"
                  value={formData.objectives}
                  onChange={(e) => setFormData({...formData, objectives: e.target.value})}
                  placeholder="List main objectives (one per line)&#10;• Objective 1&#10;• Objective 2&#10;• Objective 3"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-24"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="requirements" className="text-[#F6F6F6]">Stakeholder Requirements</Label>
                <Textarea
                  id="requirements"
                  value={formData.requirements}
                  onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                  placeholder="Required expertise, resources, or capabilities from collaborating organizations"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact" className="text-[#F6F6F6]">Contact Information *</Label>
                <Input
                  id="contact"
                  type="email"
                  value={formData.contact}
                  onChange={(e) => setFormData({...formData, contact: e.target.value})}
                  placeholder="project.contact@organization.org"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                  required
                />
              </div>

              <DialogFooter className="gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowCreateForm(false)}
                  className="border-gray-500/40 text-gray-400 hover:bg-gray-500/10"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-[#145214] hover:bg-[#145214]/80"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Proposal
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Collaboration Details Modal */}
        <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0A0A0A] border-[#328CC1]/20">
            {selectedCollaboration && (
              <>
                <DialogHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <DialogTitle className="text-xl font-bold text-[#F6F6F6]">
                        {selectedCollaboration.title}
                      </DialogTitle>
                      <DialogDescription className="text-gray-300 mt-2">
                        {selectedCollaboration.description}
                      </DialogDescription>
                    </div>
                    <Badge
                      className={
                        selectedCollaboration.status === "Active"
                          ? "bg-[#145214]"
                          : selectedCollaboration.status === "Planning"
                            ? "bg-orange-600"
                            : "bg-gray-600"
                      }
                    >
                      {selectedCollaboration.status}
                    </Badge>
                  </div>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Key Information */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-black/40 border-[#328CC1]/20">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-5 h-5 text-[#328CC1]" />
                          <div>
                            <p className="text-xs text-gray-400">Location</p>
                            <p className="font-medium">{selectedCollaboration.location}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-black/40 border-[#328CC1]/20">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <DollarSign className="w-5 h-5 text-[#145214]" />
                          <div>
                            <p className="text-xs text-gray-400">Funding</p>
                            <p className="font-medium">{selectedCollaboration.funding}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-black/40 border-[#328CC1]/20">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <Clock className="w-5 h-5 text-[#328CC1]" />
                          <div>
                            <p className="text-xs text-gray-400">Timeline</p>
                            <p className="font-medium">{selectedCollaboration.timeline}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Detailed Description */}
                  <div>
                    <h4 className="font-semibold text-[#F6F6F6] mb-3">Project Overview</h4>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedCollaboration.detailedDescription}
                    </p>
                  </div>

                  {/* Objectives */}
                  <div>
                    <h4 className="font-semibold text-[#F6F6F6] mb-3">Key Objectives</h4>
                    <ul className="space-y-2">
                      {selectedCollaboration.objectives.map((objective, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Target className="w-4 h-4 text-[#145214] mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300">{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Current Participants */}
                  <div>
                    <h4 className="font-semibold text-[#F6F6F6] mb-3">Current Participants</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center space-x-2">
                        <Building2 className="w-4 h-4 text-[#0B3C5D]" />
                        <span className="text-sm">{selectedCollaboration.participants.governments} Governments</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <GraduationCap className="w-4 h-4 text-[#328CC1]" />
                        <span className="text-sm">{selectedCollaboration.participants.universities} Universities</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <HandHeart className="w-4 h-4 text-[#145214]" />
                        <span className="text-sm">{selectedCollaboration.participants.ngos} NGOs</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-[#328CC1]" />
                        <span className="text-sm">{selectedCollaboration.participants.communities} Communities</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div>
                    <h4 className="font-semibold text-[#F6F6F6] mb-3">Project Progress</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Overall Completion</span>
                        <span>{selectedCollaboration.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3">
                        <div
                          className="bg-[#145214] h-3 rounded-full transition-all duration-300"
                          ref={(el) => {
                            if (el) el.style.width = `${selectedCollaboration.progress}%`;
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Requirements */}
                  {selectedCollaboration.requirements && (
                    <div>
                      <h4 className="font-semibold text-[#F6F6F6] mb-3">Stakeholder Requirements</h4>
                      <p className="text-gray-300 leading-relaxed">
                        {selectedCollaboration.requirements}
                      </p>
                    </div>
                  )}

                  {/* Contact Information */}
                  <div>
                    <h4 className="font-semibold text-[#F6F6F6] mb-3">Contact Information</h4>
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4 text-[#328CC1]" />
                      <span className="text-gray-300">{selectedCollaboration.contact}</span>
                    </div>
                  </div>
                </div>

                <DialogFooter className="gap-2 mt-6">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      navigator.clipboard.writeText(selectedCollaboration.contact)
                      alert("Contact information copied to clipboard!")
                    }}
                    className="border-[#328CC1]/40 text-[#328CC1] hover:bg-[#328CC1]/10"
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    Share Project
                  </Button>
                  <Button 
                    onClick={() => {
                      setShowDetailsModal(false)
                      handleJoinCollaboration(selectedCollaboration.id)
                    }}
                    className={`${
                      joinedCollaborations.has(selectedCollaboration.id) 
                        ? "bg-green-600 hover:bg-green-700" 
                        : "bg-[#145214] hover:bg-[#145214]/80"
                    }`}
                  >
                    {joinedCollaborations.has(selectedCollaboration.id) ? (
                      <>
                        <UserCheck className="w-4 h-4 mr-2" />
                        Already Joined
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Join Collaboration
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Partners Modal */}
        <Dialog open={showPartnersModal} onOpenChange={setShowPartnersModal}>
          <DialogContent className="max-w-4xl bg-black/95 border-[#328CC1]/20">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                {selectedStakeholderType} Partners
              </DialogTitle>
              <DialogDescription>
                Detailed information about our {selectedStakeholderType?.toLowerCase()} partners
              </DialogDescription>
            </DialogHeader>
            {selectedStakeholderType && partnersData[selectedStakeholderType] && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                {partnersData[selectedStakeholderType].map((partner, index) => (
                  <Card key={index} className="bg-black/40 border-[#328CC1]/20">
                    <CardHeader>
                      <CardTitle className="text-lg">{partner.name}</CardTitle>
                      <CardDescription>{partner.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-[#328CC1]" />
                        <span className="text-sm">{partner.contact}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ExternalLink className="w-4 h-4 text-[#328CC1]" />
                        <span className="text-sm">{partner.email}</span>
                      </div>
                      <div className="text-sm text-gray-300">
                        <strong>Expertise:</strong> {partner.expertise.join(", ")}
                      </div>
                      <div className="text-sm text-gray-400">
                        Active Projects: {partner.activeProjects} | Est. {partner.established}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Resource Modal */}
        <Dialog open={showResourceModal} onOpenChange={setShowResourceModal}>
          <DialogContent className="max-w-4xl bg-black/95 border-[#328CC1]/20">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                {selectedResource?.type === 'documentation' && 'Documentation Resources'}
                {selectedResource?.type === 'communication' && 'Communication Channels'}
                {selectedResource?.type === 'tools' && 'Project Management Tools'}
              </DialogTitle>
              <DialogDescription>
                Access available resources and tools for collaboration
              </DialogDescription>
            </DialogHeader>
            {selectedResource && (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {selectedResource.type === 'documentation' && resourcesData.documentation.items.map((doc, index) => (
                  <Card key={index} className="bg-black/40 border-[#328CC1]/20">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium">{doc.title}</h4>
                          <p className="text-sm text-gray-300 mt-1">{doc.description}</p>
                          <p className="text-xs text-gray-400 mt-2">Updated: {doc.lastUpdated}</p>
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-[#328CC1]/20 hover:bg-[#328CC1]/30"
                          onClick={() => window.open(doc.downloadUrl, '_blank')}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {selectedResource.type === 'communication' && resourcesData.communication.channels.map((channel, index) => (
                  <Card key={index} className="bg-black/40 border-[#328CC1]/20">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium">{channel.name}</h4>
                          <p className="text-sm text-gray-300 mt-1">{channel.description}</p>
                          <p className="text-xs text-gray-400 mt-2">
                            {channel.platform} • {channel.members} members • {channel.category}
                          </p>
                        </div>
                        <Button 
                          size="sm" 
                          className={`${joinedChannels.has(channel.id) 
                            ? 'bg-green-600 hover:bg-green-700' 
                            : 'bg-[#145214]/20 hover:bg-[#145214]/30'}`}
                          onClick={() => handleJoinChannel(channel)}
                        >
                          {joinedChannels.has(channel.id) ? 'Joined' : 'Join'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {selectedResource.type === 'tools' && resourcesData.tools.platforms.map((tool, index) => (
                  <Card key={index} className="bg-black/40 border-[#328CC1]/20">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium">{tool.name}</h4>
                          <p className="text-sm text-gray-300 mt-1">{tool.description}</p>
                          <div className="text-xs text-gray-400 mt-2">
                            <p>Features: {tool.features.join(", ")}</p>
                            <p>Pricing: {tool.pricing}</p>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-[#328CC1]/20 hover:bg-[#328CC1]/30"
                          onClick={() => handleLaunchTool(tool)}
                        >
                          <PlayCircle className="w-4 h-4 mr-1" />
                          Launch
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Meeting Modal */}
        <Dialog open={showMeetingModal} onOpenChange={setShowMeetingModal}>
          <DialogContent className="max-w-2xl bg-black/95 border-[#328CC1]/20">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Schedule New Meeting</DialogTitle>
              <DialogDescription>
                Create a new collaboration meeting or real-time session
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target as HTMLFormElement)
              const participants = formData.get('participants') as string
              const meetingData = {
                title: formData.get('title') as string,
                description: formData.get('description') as string,
                date: formData.get('date') as string,
                time: formData.get('time') as string,
                type: formData.get('type') as string,
                duration: formData.get('duration') as string,
                participants: participants?.split(',').map(p => p.trim()).filter(p => p) || []
              }
              handleScheduleMeeting(meetingData)
            }}>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="meetingTitle" className="text-sm font-medium">Meeting Title</label>
                    <input
                      id="meetingTitle"
                      name="title"
                      type="text"
                      required
                      title="Enter meeting title"
                      className="w-full p-2 bg-black/40 border border-[#328CC1]/20 rounded mt-1"
                      placeholder="Enter meeting title"
                    />
                  </div>
                  <div>
                    <label htmlFor="meetingType" className="text-sm font-medium">Meeting Type</label>
                    <select
                      id="meetingType"
                      name="type"
                      required
                      title="Select meeting type"
                      className="w-full p-2 bg-black/40 border border-[#328CC1]/20 rounded mt-1"
                    >
                      <option value="video">Video Conference</option>
                      <option value="audio">Audio Call</option>
                      <option value="hybrid">Hybrid Meeting</option>
                      <option value="webinar">Webinar</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <textarea
                    name="description"
                    className="w-full p-2 bg-black/40 border border-[#328CC1]/20 rounded mt-1"
                    rows={3}
                    placeholder="Meeting agenda and description"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="meetingDate" className="text-sm font-medium">Date</label>
                    <input
                      id="meetingDate"
                      name="date"
                      type="date"
                      required
                      title="Select meeting date"
                      className="w-full p-2 bg-black/40 border border-[#328CC1]/20 rounded mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="meetingTime" className="text-sm font-medium">Time</label>
                    <input
                      id="meetingTime"
                      name="time"
                      type="time"
                      required
                      title="Select meeting time"
                      className="w-full p-2 bg-black/40 border border-[#328CC1]/20 rounded mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="meetingDuration" className="text-sm font-medium">Duration (mins)</label>
                    <select
                      id="meetingDuration"
                      name="duration"
                      title="Select meeting duration"
                      className="w-full p-2 bg-black/40 border border-[#328CC1]/20 rounded mt-1"
                    >
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="meetingParticipants" className="text-sm font-medium">Participants (comma-separated emails)</label>
                  <input
                    id="meetingParticipants"
                    name="participants"
                    type="text"
                    title="Enter participant email addresses"
                    className="w-full p-2 bg-black/40 border border-[#328CC1]/20 rounded mt-1"
                    placeholder="user1@example.com, user2@example.com"
                  />
                </div>
              </div>

              <DialogFooter className="mt-6">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowMeetingModal(false)}
                  className="border-[#328CC1]/20"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-[#145214] hover:bg-[#145214]/80"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Schedule Meeting
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Create Project Modal */}
        <Dialog open={showCreateProjectForm} onOpenChange={setShowCreateProjectForm}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0A0A0A] border-[#328CC1]/20">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-[#F6F6F6]">
                Create New Environmental Project
              </DialogTitle>
              <DialogDescription className="text-gray-300">
                Propose a new environmental project for community collaboration
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleProjectSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="projectTitle" className="text-sm font-medium text-[#F6F6F6]">Project Title</Label>
                  <Input
                    id="projectTitle"
                    value={projectFormData.title}
                    onChange={(e) => setProjectFormData({...projectFormData, title: e.target.value})}
                    placeholder="e.g., Urban Forest Restoration Initiative"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="projectCategory" className="text-sm font-medium text-[#F6F6F6]">Category</Label>
                  <Select value={projectFormData.category} onValueChange={(value) => setProjectFormData({...projectFormData, category: value})}>
                    <SelectTrigger className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]">
                      <SelectValue placeholder="Select project category" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-[#328CC1]/20">
                      <SelectItem value="conservation">Conservation</SelectItem>
                      <SelectItem value="restoration">Restoration</SelectItem>
                      <SelectItem value="research">Research</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="policy">Policy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectDescription" className="text-sm font-medium text-[#F6F6F6]">Short Description</Label>
                <Textarea
                  id="projectDescription"
                  value={projectFormData.description}
                  onChange={(e) => setProjectFormData({...projectFormData, description: e.target.value})}
                  placeholder="Brief overview of the project"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-20"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectDetailedDescription" className="text-sm font-medium text-[#F6F6F6]">Detailed Description</Label>
                <Textarea
                  id="projectDetailedDescription"
                  value={projectFormData.detailedDescription}
                  onChange={(e) => setProjectFormData({...projectFormData, detailedDescription: e.target.value})}
                  placeholder="Comprehensive description including background, methodology, and approach"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-32"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="projectLocation" className="text-sm font-medium text-[#F6F6F6]">Location</Label>
                  <Input
                    id="projectLocation"
                    value={projectFormData.location}
                    onChange={(e) => setProjectFormData({...projectFormData, location: e.target.value})}
                    placeholder="e.g., Pacific Northwest, USA"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="projectTimeline" className="text-sm font-medium text-[#F6F6F6]">Timeline</Label>
                  <Input
                    id="projectTimeline"
                    value={projectFormData.timeline}
                    onChange={(e) => setProjectFormData({...projectFormData, timeline: e.target.value})}
                    placeholder="e.g., 18 months"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectObjectives" className="text-sm font-medium text-[#F6F6F6]">Project Objectives</Label>
                <Textarea
                  id="projectObjectives"
                  value={projectFormData.objectives}
                  onChange={(e) => setProjectFormData({...projectFormData, objectives: e.target.value})}
                  placeholder="List main objectives (one per line)&#10;• Objective 1&#10;• Objective 2&#10;• Objective 3"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-24"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="projectBudget" className="text-sm font-medium text-[#F6F6F6]">Estimated Budget</Label>
                  <Input
                    id="projectBudget"
                    value={projectFormData.budget}
                    onChange={(e) => setProjectFormData({...projectFormData, budget: e.target.value})}
                    placeholder="e.g., $50,000"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="projectContact" className="text-sm font-medium text-[#F6F6F6]">Contact Email</Label>
                  <Input
                    id="projectContact"
                    type="email"
                    value={projectFormData.contact}
                    onChange={(e) => setProjectFormData({...projectFormData, contact: e.target.value})}
                    placeholder="project.lead@organization.org"
                    className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectSkills" className="text-sm font-medium text-[#F6F6F6]">Required Skills & Expertise</Label>
                <Textarea
                  id="projectSkills"
                  value={projectFormData.requiredSkills}
                  onChange={(e) => setProjectFormData({...projectFormData, requiredSkills: e.target.value})}
                  placeholder="Describe the skills, expertise, or resources needed from collaborating organizations"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectOutcome" className="text-sm font-medium text-[#F6F6F6]">Expected Outcomes</Label>
                <Textarea
                  id="projectOutcome"
                  value={projectFormData.expectedOutcome}
                  onChange={(e) => setProjectFormData({...projectFormData, expectedOutcome: e.target.value})}
                  placeholder="Describe the expected environmental impact and measurable outcomes"
                  className="bg-black/40 border-[#328CC1]/20 text-[#F6F6F6] h-20"
                />
              </div>

              <DialogFooter className="gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowCreateProjectForm(false)}
                  className="border-[#328CC1]/20"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-[#145214] hover:bg-[#145214]/80"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Create Project
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Project Details Modal */}
        <Dialog open={showProjectDetailsModal} onOpenChange={setShowProjectDetailsModal}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0A0A0A] border-[#328CC1]/20">
            {selectedProject && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold text-[#F6F6F6]">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-gray-300">
                    {selectedProject.category} • {selectedProject.location} • {selectedProject.timeline}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-black/20 p-4 rounded-lg border border-[#328CC1]/10">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-[#145214]" />
                        <span className="text-sm font-medium">Budget</span>
                      </div>
                      <span className="text-lg font-bold text-[#145214]">{selectedProject.budget || selectedProject.funding}</span>
                    </div>
                    <div className="bg-black/20 p-4 rounded-lg border border-[#328CC1]/10">
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="w-4 h-4 text-[#328CC1]" />
                        <span className="text-sm font-medium">Timeline</span>
                      </div>
                      <span className="text-lg font-bold text-[#328CC1]">{selectedProject.timeline}</span>
                    </div>
                    <div className="bg-black/20 p-4 rounded-lg border border-[#328CC1]/10">
                      <div className="flex items-center space-x-2 mb-2">
                        <Target className="w-4 h-4 text-[#0B3C5D]" />
                        <span className="text-sm font-medium">Progress</span>
                      </div>
                      <span className="text-lg font-bold text-[#0B3C5D]">{selectedProject.progress}%</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-3 text-[#F6F6F6]">Project Description</h4>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedProject.detailedDescription || selectedProject.description}
                    </p>
                  </div>

                  {selectedProject.objectives && (
                    <div>
                      <h4 className="text-lg font-semibold mb-3 text-[#F6F6F6]">Objectives</h4>
                      <div className="bg-black/20 p-4 rounded-lg border border-[#328CC1]/10">
                        <pre className="text-gray-300 whitespace-pre-wrap text-sm">
                          {selectedProject.objectives}
                        </pre>
                      </div>
                    </div>
                  )}

                  {selectedProject.requiredSkills && (
                    <div>
                      <h4 className="text-lg font-semibold mb-3 text-[#F6F6F6]">Required Skills & Expertise</h4>
                      <p className="text-gray-300 bg-black/20 p-4 rounded-lg border border-[#328CC1]/10">
                        {selectedProject.requiredSkills}
                      </p>
                    </div>
                  )}

                  {selectedProject.expectedOutcome && (
                    <div>
                      <h4 className="text-lg font-semibold mb-3 text-[#F6F6F6]">Expected Outcomes</h4>
                      <p className="text-gray-300 bg-black/20 p-4 rounded-lg border border-[#328CC1]/10">
                        {selectedProject.expectedOutcome}
                      </p>
                    </div>
                  )}

                  <div>
                    <h4 className="text-lg font-semibold mb-3 text-[#F6F6F6]">Collaboration Participants</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-[#0B3C5D]/20 p-3 rounded-lg border border-[#0B3C5D]/40 text-center">
                        <Building2 className="w-6 h-6 text-[#0B3C5D] mx-auto mb-2" />
                        <span className="text-sm text-gray-300">Government</span>
                        <div className="text-lg font-bold text-[#0B3C5D]">{selectedProject.participants.governments}</div>
                      </div>
                      <div className="bg-[#328CC1]/20 p-3 rounded-lg border border-[#328CC1]/40 text-center">
                        <GraduationCap className="w-6 h-6 text-[#328CC1] mx-auto mb-2" />
                        <span className="text-sm text-gray-300">Universities</span>
                        <div className="text-lg font-bold text-[#328CC1]">{selectedProject.participants.universities}</div>
                      </div>
                      <div className="bg-[#145214]/20 p-3 rounded-lg border border-[#145214]/40 text-center">
                        <HandHeart className="w-6 h-6 text-[#145214] mx-auto mb-2" />
                        <span className="text-sm text-gray-300">NGOs</span>
                        <div className="text-lg font-bold text-[#145214]">{selectedProject.participants.ngos}</div>
                      </div>
                      <div className="bg-[#328CC1]/20 p-3 rounded-lg border border-[#328CC1]/40 text-center">
                        <Users className="w-6 h-6 text-[#328CC1] mx-auto mb-2" />
                        <span className="text-sm text-gray-300">Communities</span>
                        <div className="text-lg font-bold text-[#328CC1]">{selectedProject.participants.communities}</div>
                      </div>
                    </div>
                  </div>

                  {selectedProject.contact && (
                    <div>
                      <h4 className="text-lg font-semibold mb-3 text-[#F6F6F6]">Contact Information</h4>
                      <div className="bg-black/20 p-4 rounded-lg border border-[#328CC1]/10">
                        <span className="text-gray-300">Project Lead: {selectedProject.contact}</span>
                      </div>
                    </div>
                  )}
                </div>

                <DialogFooter className="gap-2 mt-6">
                  <Button 
                    onClick={() => {
                      if (selectedProject.contact) {
                        window.open(`mailto:${selectedProject.contact}?subject=Interest in ${selectedProject.title}`, '_blank')
                      }
                    }}
                    variant="outline"
                    className="border-[#328CC1]/40 bg-transparent"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contact Project Lead
                  </Button>
                  <Button 
                    onClick={() => handleJoinProject(selectedProject.id)}
                    className={`${
                      joinedCollaborations.has(selectedProject.id) 
                        ? "bg-green-600 hover:bg-green-700" 
                        : "bg-[#145214] hover:bg-[#145214]/80"
                    }`}
                  >
                    {joinedCollaborations.has(selectedProject.id) ? (
                      <>
                        <UserCheck className="w-4 h-4 mr-2" />
                        Already Joined
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Join Project
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
