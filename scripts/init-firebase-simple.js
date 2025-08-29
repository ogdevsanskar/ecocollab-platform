#!/usr/bin/env node

/**
 * Simplified Firebase Project Setup Script
 * This script helps initialize your Firebase project with minimal sample data
 */

const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  addDoc, 
  doc, 
  setDoc,
  Timestamp,
  connectFirestoreEmulator
} = require('firebase/firestore');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.replace(/"/g, ''),
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  // Exclude measurement ID to avoid Analytics stream conflicts
  // measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID?.replace(/"/g, '')
};

console.log('🔧 Firebase Config:', firebaseConfig);

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Simple sample project data
const sampleProject = {
  title: "Amazon Rainforest Restoration",
  slug: "amazon-restoration",
  category: "reforestation",
  status: "active",
  description: "Restore degraded Amazon rainforest",
  longDescription: "A community-led initiative to restore degraded Amazon rainforest areas through sustainable reforestation practices.",
  location: {
    country: "Brazil",
    region: "Amazon Basin"
  },
  fundingGoal: 100000,
  fundsRaised: 45000,
  currency: "USD",
  timeline: {
    startDate: Timestamp.fromDate(new Date('2024-01-01')),
    endDate: Timestamp.fromDate(new Date('2025-12-31')),
    duration: "24 months"
  },
  impact: {
    co2Reduction: 5000,
    treesPlanted: 10000,
    areaRestored: 500
  },
  images: {
    hero: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop&crop=center",
    gallery: []
  },
  teamMembers: [],
  stakeholders: [],
  createdBy: "system",
  participantCount: 150,
  viewCount: 850,
  favoriteCount: 42,
  featured: true,
  verified: true,
  tags: ["reforestation", "amazon", "conservation"]
};

const sampleUser = {
  email: "demo@example.com",
  displayName: "Demo User",
  bio: "Environmental enthusiast",
  location: "Global",
  expertise: ["Conservation", "Sustainability"],
  contributionStats: {
    projectsSupported: 1,
    totalDonated: 100,
    projectsCreated: 0,
    impactPoints: 50
  },
  preferences: {
    notifications: true,
    newsletter: true,
    publicProfile: true
  }
};

async function initializeDatabase() {
  try {
    console.log('🚀 Starting Firebase database initialization...');
    
    // Test connection first
    console.log('🔍 Testing Firebase connection...');
    
    // Add a simple test document
    console.log('📝 Adding test project...');
    const projectRef = await addDoc(collection(db, 'projects'), {
      ...sampleProject,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    console.log(`✅ Added project with ID: ${projectRef.id}`);
    
    // Add test user
    console.log('👤 Adding test user...');
    const userRef = await addDoc(collection(db, 'users'), {
      ...sampleUser,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    console.log(`✅ Added user with ID: ${userRef.id}`);
    
    // Add app config
    console.log('⚙️ Setting up app configuration...');
    await setDoc(doc(db, 'app_config', 'main'), {
      version: '1.0.0',
      maintenanceMode: false,
      featuredProjects: [projectRef.id],
      announcements: [
        {
          message: "Welcome to EcoCollab! 🌱",
          type: "info",
          active: true
        }
      ],
      platformStats: {
        totalProjects: 1,
        totalUsers: 1,
        totalFunding: 45000,
        co2Saved: 5000,
        treesPlanted: 10000
      },
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    
    console.log('🎉 Database initialization completed successfully!');
    console.log('\n📋 What was created:');
    console.log(`• Project: ${sampleProject.title}`);
    console.log(`• User: ${sampleUser.displayName}`);
    console.log('• App configuration');
    console.log('\n🔗 Next steps:');
    console.log('1. Test your application at http://localhost:3001');
    console.log('2. Visit http://localhost:3001/test-firebase to test Firebase integration');
    console.log('3. Check Firebase Console to see your data');
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check your Firebase configuration in .env.local');
    console.log('2. Ensure your Firebase project allows writes');
    console.log('3. Check your internet connection');
    console.log('4. Verify Firestore security rules allow writes');
    process.exit(1);
  }
}

// Run the initialization
if (require.main === module) {
  initializeDatabase();
}

module.exports = { initializeDatabase };
