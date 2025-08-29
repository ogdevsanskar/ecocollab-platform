#!/usr/bin/env node

/**
 * Firebase Project Setup Script
 * This script helps initialize your Firebase project with sample data
 */

const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  addDoc, 
  doc, 
  setDoc,
  Timestamp 
} = require('firebase/firestore');

// Firebase configuration (you'll need to update this with your actual config)
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Sample data
const sampleProjects = [
  {
    title: "Amazon Rainforest Restoration Initiative",
    slug: "amazon-rainforest-restoration",
    category: "reforestation",
    status: "active",
    description: "Large-scale reforestation project in the Amazon Basin",
    longDescription: "Comprehensive reforestation initiative aimed at restoring 50,000 hectares of degraded Amazon rainforest through community-led conservation efforts.",
    location: {
      country: "Brazil",
      region: "Amazon Basin",
      coordinates: { lat: -3.4653, lng: -62.2159 }
    },
    fundingGoal: 2500000,
    fundsRaised: 1875000,
    currency: "USD",
    timeline: {
      startDate: Timestamp.fromDate(new Date('2024-01-01')),
      endDate: Timestamp.fromDate(new Date('2027-12-31')),
      duration: "36 months"
    },
    impact: {
      co2Reduction: 125000,
      treesPlanted: 150000,
      areaRestored: 12500,
      waterSaved: 2500000,
      biodiversityIndex: 8.7,
      peopleImpacted: 5000
    },
    images: {
      hero: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop&crop=center",
      gallery: [
        "https://images.unsplash.com/photo-1574263867128-2f85c2d7c2df?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1569163139394-de4e5f43e4e3?w=400&h=300&fit=crop&crop=center"
      ]
    },
    teamMembers: [],
    stakeholders: ["Government of Brazil", "WWF", "Conservation International"],
    createdBy: "system",
    participantCount: 1247,
    viewCount: 5420,
    favoriteCount: 892,
    featured: true,
    verified: true,
    tags: ["reforestation", "amazon", "conservation", "climate-change", "biodiversity"]
  },
  {
    title: "Ocean Plastic Cleanup Technology",
    slug: "ocean-plastic-cleanup",
    category: "ocean",
    status: "active",
    description: "Innovative technology to remove plastic waste from ocean gyres",
    longDescription: "Revolutionary ocean cleanup system designed to remove plastic pollution from the world's oceans using sustainable, autonomous technology.",
    location: {
      country: "International",
      region: "Pacific Ocean",
      coordinates: { lat: 36.0000, lng: -140.0000 }
    },
    fundingGoal: 5000000,
    fundsRaised: 3200000,
    currency: "USD",
    timeline: {
      startDate: Timestamp.fromDate(new Date('2024-03-01')),
      endDate: Timestamp.fromDate(new Date('2026-03-01')),
      duration: "24 months"
    },
    impact: {
      co2Reduction: 50000,
      areaRestored: 0,
      waterSaved: 0,
      biodiversityIndex: 7.2,
      peopleImpacted: 15000
    },
    images: {
      hero: "https://images.unsplash.com/photo-1569163139394-de4e5f43e4e3?w=800&h=400&fit=crop&crop=center",
      gallery: [
        "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=300&fit=crop&crop=center"
      ]
    },
    teamMembers: [],
    stakeholders: ["The Ocean Cleanup", "UN Environment", "Surfrider Foundation"],
    createdBy: "system",
    participantCount: 2156,
    viewCount: 8932,
    favoriteCount: 1456,
    featured: true,
    verified: true,
    tags: ["ocean-cleanup", "plastic-pollution", "marine-conservation", "technology"]
  }
];

const sampleUsers = [
  {
    email: "maria.santos@example.com",
    displayName: "Dr. Maria Santos",
    bio: "Environmental scientist specializing in rainforest restoration",
    location: "São Paulo, Brazil",
    expertise: ["Forestry", "Conservation Biology", "Environmental Science"],
    contributionStats: {
      projectsSupported: 5,
      totalDonated: 2500,
      projectsCreated: 2,
      impactPoints: 1250
    },
    preferences: {
      notifications: true,
      newsletter: true,
      publicProfile: true
    }
  }
];

async function initializeDatabase() {
  try {
    console.log('🚀 Initializing Firebase database with sample data...');
    
    // Add sample projects
    console.log('📊 Adding sample projects...');
    for (const project of sampleProjects) {
      const docRef = await addDoc(collection(db, 'projects'), {
        ...project,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      console.log(`✅ Added project: ${project.title} (ID: ${docRef.id})`);
    }
    
    // Add sample users
    console.log('👥 Adding sample users...');
    for (const user of sampleUsers) {
      const docRef = await addDoc(collection(db, 'users'), {
        ...user,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      console.log(`✅ Added user: ${user.displayName} (ID: ${docRef.id})`);
    }
    
    // Add app configuration
    console.log('⚙️ Setting up app configuration...');
    await setDoc(doc(db, 'app_config', 'main'), {
      version: '1.0.0',
      maintenanceMode: false,
      featuredProjects: [],
      announcements: [
        {
          message: "Welcome to EcoCollab! 🌱 Start exploring environmental projects.",
          type: "info",
          active: true
        }
      ],
      platformStats: {
        totalProjects: sampleProjects.length,
        totalUsers: sampleUsers.length,
        totalFunding: 5075000,
        co2Saved: 175000,
        treesPlanted: 150000
      },
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    
    console.log('🎉 Database initialization completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Update your .env.local file with your Firebase configuration');
    console.log('2. Deploy Firestore security rules: firebase deploy --only firestore:rules');
    console.log('3. Test your application with the sample data');
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  }
}

// Run the initialization if this script is executed directly
if (require.main === module) {
  initializeDatabase();
}

module.exports = { initializeDatabase };
