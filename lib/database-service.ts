// Firebase database service functions
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  writeBatch,
  increment,
  arrayUnion,
  arrayRemove,
  DocumentSnapshot,
  QueryDocumentSnapshot,
  onSnapshot,
  Unsubscribe
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import {
  Project,
  UserProfile,
  Donation,
  Milestone,
  ProjectUpdate,
  Collaboration,
  EnvironmentalData,
  Comment,
  Notification,
  ActivityLog
} from '@/types/database'

// Collection names
export const COLLECTIONS = {
  USERS: 'users',
  PROJECTS: 'projects',
  DONATIONS: 'donations',
  MILESTONES: 'milestones',
  UPDATES: 'project_updates',
  COLLABORATIONS: 'collaborations',
  ENVIRONMENTAL_DATA: 'environmental_data',
  COMMENTS: 'comments',
  NOTIFICATIONS: 'notifications',
  ACTIVITY_LOGS: 'activity_logs',
  CONFIG: 'app_config'
} as const

// Generic CRUD operations
export class DatabaseService<T> {
  constructor(private collectionName: string) {}

  async create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const now = Timestamp.now()
      const docRef = await addDoc(collection(db, this.collectionName), {
        ...data,
        createdAt: now,
        updatedAt: now
      })
      return docRef.id
    } catch (error) {
      console.error(`Error creating document in ${this.collectionName}:`, error)
      throw error
    }
  }

  async getById(id: string): Promise<T | null> {
    try {
      const docRef = doc(db, this.collectionName, id)
      const docSnap = await getDoc(docRef)
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as T
      }
      return null
    } catch (error) {
      console.error(`Error getting document ${id} from ${this.collectionName}:`, error)
      throw error
    }
  }

  async update(id: string, data: Partial<Omit<T, 'id' | 'createdAt'>>): Promise<void> {
    try {
      const docRef = doc(db, this.collectionName, id)
      await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now()
      })
    } catch (error) {
      console.error(`Error updating document ${id} in ${this.collectionName}:`, error)
      throw error
    }
  }

  async delete(id: string): Promise<void> {
    try {
      const docRef = doc(db, this.collectionName, id)
      await deleteDoc(docRef)
    } catch (error) {
      console.error(`Error deleting document ${id} from ${this.collectionName}:`, error)
      throw error
    }
  }

  async getAll(limitCount = 50): Promise<T[]> {
    try {
      const q = query(
        collection(db, this.collectionName),
        orderBy('createdAt', 'desc'),
        limit(limitCount)
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as T[]
    } catch (error) {
      console.error(`Error getting all documents from ${this.collectionName}:`, error)
      throw error
    }
  }

  // Real-time listener
  onSnapshot(
    callback: (data: T[]) => void,
    errorCallback?: (error: Error) => void
  ): Unsubscribe {
    const q = query(
      collection(db, this.collectionName),
      orderBy('createdAt', 'desc')
    )
    
    return onSnapshot(q, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as T[]
        callback(data)
      },
      errorCallback
    )
  }
}

// Specialized service classes
export class ProjectService extends DatabaseService<Project> {
  constructor() {
    super(COLLECTIONS.PROJECTS)
  }

  async getFeaturedProjects(): Promise<Project[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.PROJECTS),
        where('featured', '==', true),
        where('status', '==', 'active'),
        orderBy('createdAt', 'desc'),
        limit(6)
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Project[]
    } catch (error) {
      console.error('Error getting featured projects:', error)
      throw error
    }
  }

  async getProjectsByCategory(category: string): Promise<Project[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.PROJECTS),
        where('category', '==', category),
        where('status', 'in', ['active', 'completed']),
        orderBy('createdAt', 'desc')
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Project[]
    } catch (error) {
      console.error(`Error getting projects by category ${category}:`, error)
      throw error
    }
  }

  async searchProjects(searchTerm: string): Promise<Project[]> {
    try {
      // Note: Firestore doesn't have full-text search. In production, use Algolia or similar
      const q = query(
        collection(db, COLLECTIONS.PROJECTS),
        where('tags', 'array-contains-any', [searchTerm.toLowerCase()]),
        limit(20)
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Project[]
    } catch (error) {
      console.error('Error searching projects:', error)
      throw error
    }
  }

  async incrementViewCount(projectId: string): Promise<void> {
    try {
      const docRef = doc(db, COLLECTIONS.PROJECTS, projectId)
      await updateDoc(docRef, {
        viewCount: increment(1),
        updatedAt: Timestamp.now()
      })
    } catch (error) {
      console.error('Error incrementing view count:', error)
      throw error
    }
  }

  async addFavorite(projectId: string): Promise<void> {
    try {
      const docRef = doc(db, COLLECTIONS.PROJECTS, projectId)
      await updateDoc(docRef, {
        favoriteCount: increment(1),
        updatedAt: Timestamp.now()
      })
    } catch (error) {
      console.error('Error adding favorite:', error)
      throw error
    }
  }
}

export class DonationService extends DatabaseService<Donation> {
  constructor() {
    super(COLLECTIONS.DONATIONS)
  }

  async getProjectDonations(projectId: string): Promise<Donation[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.DONATIONS),
        where('projectId', '==', projectId),
        where('status', '==', 'completed'),
        orderBy('createdAt', 'desc')
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Donation[]
    } catch (error) {
      console.error('Error getting project donations:', error)
      throw error
    }
  }

  async getUserDonations(userId: string): Promise<Donation[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.DONATIONS),
        where('donorId', '==', userId),
        orderBy('createdAt', 'desc')
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Donation[]
    } catch (error) {
      console.error('Error getting user donations:', error)
      throw error
    }
  }

  async updateProjectFunding(projectId: string, amount: number): Promise<void> {
    try {
      const batch = writeBatch(db)
      
      // Update project funds raised
      const projectRef = doc(db, COLLECTIONS.PROJECTS, projectId)
      batch.update(projectRef, {
        fundsRaised: increment(amount),
        updatedAt: Timestamp.now()
      })
      
      await batch.commit()
    } catch (error) {
      console.error('Error updating project funding:', error)
      throw error
    }
  }
}

export class MilestoneService extends DatabaseService<Milestone> {
  constructor() {
    super(COLLECTIONS.MILESTONES)
  }

  async getProjectMilestones(projectId: string): Promise<Milestone[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.MILESTONES),
        where('projectId', '==', projectId),
        orderBy('targetDate', 'asc')
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Milestone[]
    } catch (error) {
      console.error('Error getting project milestones:', error)
      throw error
    }
  }

  async completeMilestone(milestoneId: string): Promise<void> {
    try {
      await this.update(milestoneId, {
        status: 'completed',
        completedDate: Timestamp.now(),
        progress: 100
      })
    } catch (error) {
      console.error('Error completing milestone:', error)
      throw error
    }
  }
}

export class UpdateService extends DatabaseService<ProjectUpdate> {
  constructor() {
    super(COLLECTIONS.UPDATES)
  }

  async getProjectUpdates(projectId: string): Promise<ProjectUpdate[]> {
    try {
      const q = query(
        collection(db, COLLECTIONS.UPDATES),
        where('projectId', '==', projectId),
        where('visibility', '==', 'public'),
        orderBy('createdAt', 'desc')
      )
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ProjectUpdate[]
    } catch (error) {
      console.error('Error getting project updates:', error)
      throw error
    }
  }
}

export class UserService extends DatabaseService<UserProfile> {
  constructor() {
    super(COLLECTIONS.USERS)
  }

  async getUserByEmail(email: string): Promise<UserProfile | null> {
    try {
      const q = query(
        collection(db, COLLECTIONS.USERS),
        where('email', '==', email),
        limit(1)
      )
      const querySnapshot = await getDocs(q)
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0]
        return { id: doc.id, ...doc.data() } as UserProfile
      }
      return null
    } catch (error) {
      console.error('Error getting user by email:', error)
      throw error
    }
  }

  async updateContributionStats(
    userId: string, 
    stats: Partial<UserProfile['contributionStats']>
  ): Promise<void> {
    try {
      const docRef = doc(db, COLLECTIONS.USERS, userId)
      const updateData: any = { updatedAt: Timestamp.now() }
      
      Object.entries(stats).forEach(([key, value]) => {
        updateData[`contributionStats.${key}`] = increment(value)
      })
      
      await updateDoc(docRef, updateData)
    } catch (error) {
      console.error('Error updating contribution stats:', error)
      throw error
    }
  }
}

// Export service instances
export const projectService = new ProjectService()
export const donationService = new DonationService()
export const milestoneService = new MilestoneService()
export const updateService = new UpdateService()
export const userService = new UserService()
export const collaborationService = new DatabaseService<Collaboration>(COLLECTIONS.COLLABORATIONS)
export const environmentalDataService = new DatabaseService<EnvironmentalData>(COLLECTIONS.ENVIRONMENTAL_DATA)
export const commentService = new DatabaseService<Comment>(COLLECTIONS.COMMENTS)
export const notificationService = new DatabaseService<Notification>(COLLECTIONS.NOTIFICATIONS)
export const activityLogService = new DatabaseService<ActivityLog>(COLLECTIONS.ACTIVITY_LOGS)
