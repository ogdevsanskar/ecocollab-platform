/**
 * Firebase Configuration Test Script
 * Tests if Firebase is properly configured before seeding data
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc, Timestamp } from 'firebase/firestore';
import { config } from 'dotenv';

// Load environment variables
config({ path: '.env.local' });

console.log('🔍 Testing Firebase Configuration...\n');

// Check if all required environment variables are set
const requiredEnvVars = [
  'NEXT_PUBLIC_FIREBASE_API_KEY',
  'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
  'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
  'NEXT_PUBLIC_FIREBASE_APP_ID'
];

const missingVars = requiredEnvVars.filter(varName => 
  !process.env[varName] || process.env[varName].includes('your_') || process.env[varName].includes('_here')
);

if (missingVars.length > 0) {
  console.log('❌ Missing or incomplete Firebase configuration:');
  missingVars.forEach(varName => {
    console.log(`   - ${varName}: ${process.env[varName] || 'not set'}`);
  });
  console.log('\n📋 Please update your .env.local file with actual Firebase configuration values.');
  console.log('📖 See FIREBASE_CONFIG_SETUP.md for detailed instructions.');
  process.exit(1);
}

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

console.log('✅ All environment variables are set');
console.log(`📊 Project ID: ${firebaseConfig.projectId}`);

try {
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  
  console.log('✅ Firebase initialized successfully');
  
  // Test database connection by creating a test document
  console.log('🔄 Testing database connection...');
  
  const testDoc = doc(db, 'test', 'connection-test');
  await setDoc(testDoc, {
    message: 'Firebase connection successful!',
    timestamp: Timestamp.now(),
    testId: Math.random().toString(36).substr(2, 9)
  });
  
  console.log('✅ Database connection successful!');
  console.log('🎉 Firebase is properly configured and ready to use');
  console.log('\n🚀 Next steps:');
  console.log('   1. Run: npm run db:seed - to populate sample data');
  console.log('   2. Run: npm run dev - to start the development server');
  console.log('   3. Visit: http://localhost:3001/test-firebase - to test the integration');
  
} catch (error) {
  console.error('❌ Firebase configuration test failed:');
  console.error(error.message);
  console.log('\n🔧 Troubleshooting:');
  console.log('   1. Verify your Firebase configuration in .env.local');
  console.log('   2. Check that Firestore is enabled in your Firebase project');
  console.log('   3. Ensure your Firebase project has the correct permissions');
  process.exit(1);
}
