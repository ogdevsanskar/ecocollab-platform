// Custom React hooks for Firebase integration
'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User 
} from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { 
  projectService, 
  userService, 
  donationService,
  milestoneService,
  updateService 
} from '@/lib/database-service'
import { 
  Project, 
  UserProfile, 
  Donation, 
  Milestone, 
  ProjectUpdate 
} from '@/types/database'

// Authentication hook
export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user)
      
      if (user) {
        // Fetch user profile from Firestore
        try {
          const profile = await userService.getUserByEmail(user.email!)
          setUserProfile(profile)
        } catch (error) {
          console.error('Error fetching user profile:', error)
        }
      } else {
        setUserProfile(null)
      }
      
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password)
      return result.user
    } catch (error) {
      console.error('Sign in error:', error)
      throw error
    }
  }

  const signUp = async (email: string, password: string, displayName: string) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password)
      
      // Create user profile in Firestore
      await userService.create({
        email,
        displayName,
        expertise: [],
        contributionStats: {
          projectsSupported: 0,
          totalDonated: 0,
          projectsCreated: 0,
          impactPoints: 0
        },
        preferences: {
          notifications: true,
          newsletter: true,
          publicProfile: true
        }
      })
      
      return result.user
    } catch (error) {
      console.error('Sign up error:', error)
      throw error
    }
  }

  const signOut = async () => {
    try {
      await firebaseSignOut(auth)
    } catch (error) {
      console.error('Sign out error:', error)
      throw error
    }
  }

  return {
    user,
    userProfile,
    loading,
    signIn,
    signUp,
    signOut
  }
}

// Projects hook
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true)
      const fetchedProjects = await projectService.getAll()
      setProjects(fetchedProjects)
      setError(null)
    } catch (err) {
      console.error('Error fetching projects:', err)
      setError('Failed to fetch projects')
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchFeaturedProjects = useCallback(async () => {
    try {
      setLoading(true)
      const featuredProjects = await projectService.getFeaturedProjects()
      setProjects(featuredProjects)
      setError(null)
    } catch (err) {
      console.error('Error fetching featured projects:', err)
      setError('Failed to fetch featured projects')
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchProjectsByCategory = useCallback(async (category: string) => {
    try {
      setLoading(true)
      const categoryProjects = await projectService.getProjectsByCategory(category)
      setProjects(categoryProjects)
      setError(null)
    } catch (err) {
      console.error('Error fetching projects by category:', err)
      setError('Failed to fetch projects by category')
    } finally {
      setLoading(false)
    }
  }, [])

  const searchProjects = useCallback(async (searchTerm: string) => {
    try {
      setLoading(true)
      const searchResults = await projectService.searchProjects(searchTerm)
      setProjects(searchResults)
      setError(null)
    } catch (err) {
      console.error('Error searching projects:', err)
      setError('Failed to search projects')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  return {
    projects,
    loading,
    error,
    fetchProjects,
    fetchFeaturedProjects,
    fetchProjectsByCategory,
    searchProjects
  }
}

// Single project hook
export function useProject(projectId: string) {
  const [project, setProject] = useState<Project | null>(null)
  const [milestones, setMilestones] = useState<Milestone[]>([])
  const [updates, setUpdates] = useState<ProjectUpdate[]>([])
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProjectData = useCallback(async () => {
    if (!projectId) return

    try {
      setLoading(true)
      
      // Fetch project details
      const projectData = await projectService.getById(projectId)
      setProject(projectData)

      if (projectData) {
        // Fetch related data
        const [milestonesData, updatesData, donationsData] = await Promise.all([
          milestoneService.getProjectMilestones(projectId),
          updateService.getProjectUpdates(projectId),
          donationService.getProjectDonations(projectId)
        ])

        setMilestones(milestonesData)
        setUpdates(updatesData)
        setDonations(donationsData)

        // Increment view count
        await projectService.incrementViewCount(projectId)
      }

      setError(null)
    } catch (err) {
      console.error('Error fetching project data:', err)
      setError('Failed to fetch project data')
    } finally {
      setLoading(false)
    }
  }, [projectId])

  useEffect(() => {
    fetchProjectData()
  }, [fetchProjectData])

  return {
    project,
    milestones,
    updates,
    donations,
    loading,
    error,
    refetch: fetchProjectData
  }
}

// Donations hook
export function useDonations(userId?: string) {
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchUserDonations = useCallback(async () => {
    if (!userId) return

    try {
      setLoading(true)
      const userDonations = await donationService.getUserDonations(userId)
      setDonations(userDonations)
      setError(null)
    } catch (err) {
      console.error('Error fetching user donations:', err)
      setError('Failed to fetch donations')
    } finally {
      setLoading(false)
    }
  }, [userId])

  const createDonation = useCallback(async (donationData: Omit<Donation, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const donationId = await donationService.create(donationData)
      
      // Update project funding
      await donationService.updateProjectFunding(donationData.projectId, donationData.amount)
      
      // Update user contribution stats if user is logged in
      if (donationData.donorId) {
        await userService.updateContributionStats(donationData.donorId, {
          projectsSupported: 1,
          totalDonated: donationData.amount
        })
      }
      
      // Refresh donations list
      await fetchUserDonations()
      
      return donationId
    } catch (err) {
      console.error('Error creating donation:', err)
      throw err
    }
  }, [fetchUserDonations])

  useEffect(() => {
    if (userId) {
      fetchUserDonations()
    }
  }, [fetchUserDonations, userId])

  return {
    donations,
    loading,
    error,
    createDonation,
    refetch: fetchUserDonations
  }
}

// Real-time data hook
export function useRealtimeProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = projectService.onSnapshot(
      (data) => {
        setProjects(data)
        setLoading(false)
      },
      (error) => {
        console.error('Real-time projects error:', error)
        setLoading(false)
      }
    )

    return unsubscribe
  }, [])

  return { projects, loading }
}

// Create project hook
export function useCreateProject() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createProject = useCallback(async (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true)
      setError(null)
      
      const projectId = await projectService.create(projectData)
      
      // Update user stats
      if (projectData.createdBy) {
        await userService.updateContributionStats(projectData.createdBy, {
          projectsCreated: 1
        })
      }
      
      return projectId
    } catch (err) {
      console.error('Error creating project:', err)
      setError('Failed to create project')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    createProject,
    loading,
    error
  }
}
