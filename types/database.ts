// Database models and interfaces for EcoCollab
import { Timestamp, DocumentReference } from 'firebase/firestore'

// Base interface for all documents
export interface BaseDocument {
  id: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

// User Profile
export interface UserProfile extends BaseDocument {
  email: string
  displayName: string
  avatar?: string
  bio?: string
  location?: string
  expertise: string[]
  socialLinks?: {
    twitter?: string
    linkedin?: string
    github?: string
    website?: string
  }
  contributionStats: {
    projectsSupported: number
    totalDonated: number
    projectsCreated: number
    impactPoints: number
  }
  preferences: {
    notifications: boolean
    newsletter: boolean
    publicProfile: boolean
  }
}

// Project Document
export interface Project extends BaseDocument {
  title: string
  slug: string
  category: 'reforestation' | 'ocean' | 'renewable' | 'conservation' | 'agriculture' | 'urban'
  status: 'planning' | 'active' | 'completed' | 'paused'
  description: string
  longDescription: string
  location: {
    country: string
    region: string
    coordinates?: {
      lat: number
      lng: number
    }
  }
  
  // Funding information
  fundingGoal: number
  fundsRaised: number
  currency: string
  fundingEndDate?: Timestamp
  
  // Project details
  timeline: {
    startDate: Timestamp
    endDate: Timestamp
    duration: string
  }
  
  // Impact metrics
  impact: {
    co2Reduction: number // tons per year
    treesPlanted?: number
    areaRestored?: number // hectares
    waterSaved?: number // liters
    biodiversityIndex?: number
    peopleImpacted?: number
  }
  
  // Media
  images: {
    hero: string
    gallery: string[]
  }
  
  // Team and stakeholders
  teamMembers: string[] // User IDs
  stakeholders: string[]
  
  // Project creator
  createdBy: string // User ID
  
  // Engagement metrics
  participantCount: number
  viewCount: number
  favoriteCount: number
  
  // Features
  featured: boolean
  verified: boolean
  
  // Tags for search and filtering
  tags: string[]
}

// Project Milestone
export interface Milestone extends BaseDocument {
  projectId: string
  title: string
  description: string
  status: 'pending' | 'in-progress' | 'completed' | 'delayed'
  targetDate: Timestamp
  completedDate?: Timestamp
  progress: number // 0-100
  evidence?: {
    images: string[]
    documents: string[]
    reports: string[]
  }
  cost?: number
}

// Project Update
export interface ProjectUpdate extends BaseDocument {
  projectId: string
  title: string
  content: string
  type: 'progress' | 'milestone' | 'alert' | 'funding' | 'news'
  author: string // User ID
  images?: string[]
  attachments?: string[]
  visibility: 'public' | 'supporters' | 'team'
}

// Donation Record
export interface Donation extends BaseDocument {
  projectId: string
  donorId?: string // User ID (anonymous if null)
  amount: number
  currency: string
  paymentMethod: 'stripe' | 'crypto' | 'bank'
  transactionId: string
  
  // Crypto specific
  cryptoDetails?: {
    currency: string
    walletAddress: string
    transactionHash: string
    networkFee: number
  }
  
  // Donor information (for receipts)
  donorInfo: {
    name: string
    email: string
    anonymous: boolean
  }
  
  // Tax receipt
  receiptRequested: boolean
  receiptSent: boolean
  
  status: 'pending' | 'completed' | 'failed' | 'refunded'
}

// Collaboration Request
export interface Collaboration extends BaseDocument {
  projectId: string
  requesterId: string // User ID
  type: 'volunteer' | 'expertise' | 'funding' | 'partnership' | 'resource'
  title: string
  description: string
  skills?: string[]
  availability?: string
  status: 'pending' | 'accepted' | 'rejected' | 'completed'
  
  response?: {
    message: string
    respondedBy: string // User ID
    respondedAt: Timestamp
  }
}

// Environmental Data Point
export interface EnvironmentalData extends BaseDocument {
  projectId: string
  dataType: 'air_quality' | 'water_quality' | 'soil_health' | 'biodiversity' | 'temperature' | 'precipitation'
  value: number
  unit: string
  location: {
    lat: number
    lng: number
    description?: string
  }
  measurementMethod: string
  source: string
  verifiedBy?: string // User ID
  
  // Sensor data
  sensorId?: string
  rawData?: any
}

// Comment System
export interface Comment extends BaseDocument {
  entityType: 'project' | 'update' | 'milestone'
  entityId: string
  authorId: string // User ID
  content: string
  parentCommentId?: string // For replies
  likes: number
  reports: number
  status: 'active' | 'hidden' | 'deleted'
}

// Notification
export interface Notification extends BaseDocument {
  userId: string
  type: 'project_update' | 'milestone_completed' | 'funding_goal' | 'collaboration_request' | 'comment_reply'
  title: string
  message: string
  entityType?: string
  entityId?: string
  read: boolean
  actionUrl?: string
}

// Activity Log
export interface ActivityLog extends BaseDocument {
  userId: string
  action: string
  entityType: string
  entityId: string
  metadata?: any
  ipAddress?: string
  userAgent?: string
}

// Admin Configuration
export interface AppConfig extends BaseDocument {
  version: string
  maintenanceMode: boolean
  featuredProjects: string[] // Project IDs
  announcements: {
    message: string
    type: 'info' | 'warning' | 'success'
    active: boolean
    expiresAt?: Timestamp
  }[]
  platformStats: {
    totalProjects: number
    totalUsers: number
    totalFunding: number
    co2Saved: number
    treesPlanted: number
  }
}

// Search and filtering types
export interface ProjectFilters {
  category?: string[]
  status?: string[]
  location?: string
  fundingRange?: {
    min: number
    max: number
  }
  impactType?: string[]
  tags?: string[]
  verified?: boolean
  featured?: boolean
}
