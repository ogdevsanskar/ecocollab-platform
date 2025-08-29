#!/usr/bin/env node

/**
 * Firebase Connection Test Script
 * Tests Firebase configuration and connection
 */

const { initializeApp } = require('firebase/app');
const { getFirestore, connectFirestoreEmulator, doc, getDoc } = require('firebase/firestore');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

async function testFirebaseConnection() {
  console.log('🧪 Testing Firebase Connection...\n');
  
  try {
    // Check if all required config values are present
    console.log('📋 Checking Configuration:');
    const requiredFields = [
      'apiKey', 'authDomain', 'projectId', 'storageBucket', 
      'messagingSenderId', 'appId'
    ];
    
    const missingFields = [];
    for (const field of requiredFields) {
      const value = firebaseConfig[field];
      if (!value || value.includes('your_') || value.includes('here')) {
        missingFields.push(field);
        console.log(`   ❌ ${field}: Missing or placeholder value`);
      } else {
        console.log(`   ✅ ${field}: Configured`);
      }
    }
    
    if (missingFields.length > 0) {
      console.log('\n🚨 Firebase Configuration Incomplete');
      console.log('📝 Please update the following values in .env.local:');
      missingFields.forEach(field => {
        console.log(`   - NEXT_PUBLIC_FIREBASE_${field.toUpperCase()}`);
      });
      console.log('\n📖 See FIREBASE_SETUP_COMPLETE.md for detailed instructions');
      return false;
    }
    
    // Initialize Firebase
    console.log('\n🔥 Initializing Firebase...');
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    console.log('   ✅ Firebase initialized successfully');
    
    // Test Firestore connection
    console.log('\n📊 Testing Firestore Connection...');
    
    // Try to read from a system collection (this will work even with no data)
    try {
      const testDocRef = doc(db, 'test', 'connection');
      await getDoc(testDocRef);
      console.log('   ✅ Firestore connection successful');
    } catch (firestoreError) {
      console.log('   ❌ Firestore connection failed:', firestoreError.message);
      return false;
    }
    
    console.log('\n🎉 Firebase Connection Test PASSED!');
    console.log('\n📋 Next Steps:');
    console.log('   1. Run: npm run db:seed');
    console.log('   2. Visit: http://localhost:3001/test-firebase');
    console.log('   3. Check Firestore Console: https://console.firebase.google.com/');
    
    return true;
    
  } catch (error) {
    console.error('\n❌ Firebase Connection Test FAILED:');
    console.error('Error:', error.message);
    
    if (error.code === 'auth/invalid-api-key') {
      console.log('\n💡 Tip: Check your Firebase API key in .env.local');
    } else if (error.code === 'auth/project-not-found') {
      console.log('\n💡 Tip: Verify your Firebase project ID is correct');
    }
    
    return false;
  }
}

// Run the test if this script is executed directly
if (require.main === module) {
  testFirebaseConnection().then((success) => {
    process.exit(success ? 0 : 1);
  });
}

module.exports = { testFirebaseConnection };
