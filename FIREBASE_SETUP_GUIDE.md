# 🔥 Firebase Integration Guide for EcoCollab

This guide will walk you through setting up Firebase as the database for your EcoCollab project.

## 📋 Prerequisites

- Firebase account (create at https://firebase.google.com)
- Node.js and npm installed
- EcoCollab project running locally

## 🚀 Setup Steps

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Enter project name: `ecocollab-platform` (or your preferred name)
4. Enable Google Analytics (optional but recommended)
5. Wait for project creation to complete

### Step 2: Set up Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Start in **test mode** (we'll update security rules later)
4. Choose a location closest to your users
5. Wait for database creation

### Step 3: Enable Authentication (Optional)

1. Go to "Authentication" in Firebase Console
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Save changes

### Step 4: Get Firebase Configuration

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Web" icon (</>) to add a web app
4. Register app name: "EcoCollab Web"
5. Copy the config object that looks like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef...",
  measurementId: "G-XXXXXXXXXX"
};
```

### Step 5: Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   copy .env.local.example .env.local
   ```

2. Update `.env.local` with your Firebase config:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

### Step 6: Deploy Security Rules

1. Install Firebase CLI globally:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   firebase init firestore
   ```
   - Select your Firebase project
   - Use `firestore.rules` for Firestore rules
   - Use `firestore.indexes.json` for indexes

4. Deploy the security rules:
   ```bash
   firebase deploy --only firestore:rules
   ```

### Step 7: Initialize Database with Sample Data

1. Run the initialization script:
   ```bash
   node scripts/init-firebase.js
   ```

   If you get errors, run this instead:
   ```bash
   npm run firebase:init
   ```

### Step 8: Update Your Components

To start using Firebase in your existing components, you can gradually replace mock data with Firebase calls:

#### Example: Update Projects Page

```typescript
// In app/projects/page.tsx
import { useProjects } from '@/hooks/useFirebase'

export default function ProjectsPage() {
  const { projects, loading, error } = useProjects()
  
  if (loading) return <div>Loading projects...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div>
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}
```

#### Example: Update Project Details Page

```typescript
// In app/projects/[id]/page.tsx
import { useProject } from '@/hooks/useFirebase'

export default function ProjectDetailPage() {
  const params = useParams()
  const { project, milestones, updates, loading } = useProject(params.id as string)
  
  if (loading) return <div>Loading...</div>
  if (!project) return <div>Project not found</div>
  
  return (
    <div>
      <h1>{project.title}</h1>
      {/* Rest of your component */}
    </div>
  )
}
```

## 🔧 Available Hooks and Services

### Firebase Hooks

- `useAuth()` - Authentication state and methods
- `useProjects()` - Fetch and manage projects
- `useProject(id)` - Fetch single project with related data
- `useDonations(userId)` - User donations and donation creation
- `useCreateProject()` - Create new projects

### Database Services

- `projectService` - CRUD operations for projects
- `donationService` - Donation management
- `userService` - User profile management
- `milestoneService` - Project milestones
- `updateService` - Project updates

## 📚 Database Schema

### Collections Structure

```
/projects
  - title, description, location, funding, etc.
/users
  - profiles, preferences, contribution stats
/donations
  - amount, project, donor, transaction details
/milestones
  - project milestones and progress tracking
/project_updates
  - project news and progress updates
/collaborations
  - partnership and volunteer requests
/environmental_data
  - sensor data and environmental metrics
/comments
  - user comments on projects and updates
/notifications
  - user notifications
```

## 🛡️ Security Rules

The provided security rules ensure:
- Users can only edit their own profiles
- Anyone can read published projects
- Only project creators can modify their projects
- Donation records are protected
- Team members can manage project content

## 🧪 Testing Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open browser and navigate to `http://localhost:3000`

3. Check browser console for any Firebase connection errors

4. Test creating, reading, and updating data through your app

## 🚨 Troubleshooting

### Common Issues

1. **"Firebase project not found"**
   - Check your project ID in `.env.local`
   - Ensure you're logged into the correct Google account

2. **"Permission denied" errors**
   - Verify your security rules are deployed
   - Check if you're authenticated when trying to write data

3. **"Network error"**
   - Check your internet connection
   - Verify Firebase project is active

4. **"Module not found" errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check that firebase is listed in package.json

### Debug Mode

Add this to your Firebase config for debugging:
```typescript
// In lib/firebase.ts
if (process.env.NODE_ENV === 'development') {
  console.log('Firebase initialized with project:', firebaseConfig.projectId)
}
```

## 📈 Next Steps

1. **Production Setup**: Update security rules for production
2. **Indexing**: Add composite indexes for complex queries
3. **Backup**: Set up automated backups
4. **Monitoring**: Enable Firebase Analytics and Performance
5. **Search**: Integrate Algolia for full-text search
6. **Storage**: Set up Firebase Storage for file uploads

## 🤝 Support

If you encounter issues:
1. Check the Firebase Console for errors
2. Review the browser console for JavaScript errors
3. Verify your environment variables are correct
4. Test with the Firebase Emulator Suite for local development

---

Your EcoCollab platform is now ready to use Firebase as a scalable, real-time database! 🌱
