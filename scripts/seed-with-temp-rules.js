#!/usr/bin/env node

/**
 * Firebase Database Seeding Script with Temporary Rules
 * This script temporarily deploys permissive rules, seeds data, then restores secure rules
 */

const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);
const fs = require('fs').promises;

async function runCommand(command, description) {
  console.log(`🔧 ${description}...`);
  try {
    const { stdout, stderr } = await execPromise(command);
    if (stderr && !stderr.includes('warning')) {
      console.error('Error:', stderr);
    }
    return stdout;
  } catch (error) {
    console.error(`Error running ${description}:`, error.message);
    throw error;
  }
}

async function seedDatabase() {
  try {
    // Step 1: Backup current rules
    console.log('📋 Backing up current Firestore rules...');
    const currentRules = await fs.readFile('firestore.rules', 'utf8');
    await fs.writeFile('firestore.rules.backup', currentRules);
    
    // Step 2: Create temporary permissive rules
    console.log('🔓 Creating temporary permissive rules...');
    const tempRules = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Temporary permissive rules for data seeding
    match /{document=**} {
      allow read, write: if true;
    }
  }
}`;
    await fs.writeFile('firestore.rules', tempRules);
    
    // Step 3: Deploy permissive rules
    await runCommand('firebase deploy --only firestore:rules --project eco-chain-13932', 'Deploying temporary rules');
    
    // Step 4: Wait a moment for rules to propagate
    console.log('⏳ Waiting for rules to propagate...');
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Step 5: Run the seeding script
    await runCommand('node scripts/init-firebase-simple.js', 'Seeding database');
    
    // Step 6: Restore original rules
    console.log('🔒 Restoring original security rules...');
    const originalRules = await fs.readFile('firestore.rules.backup', 'utf8');
    await fs.writeFile('firestore.rules', originalRules);
    
    // Step 7: Deploy secure rules
    await runCommand('firebase deploy --only firestore:rules --project eco-chain-13932', 'Deploying secure rules');
    
    // Step 8: Cleanup
    await fs.unlink('firestore.rules.backup');
    
    console.log('🎉 Database seeding completed successfully!');
    console.log('✅ Security rules have been restored');
    console.log('\n📱 Test your application:');
    console.log('• Visit: http://localhost:3001');
    console.log('• Test Firebase: http://localhost:3001/test-firebase');
    
  } catch (error) {
    console.error('❌ Error during database seeding:', error.message);
    
    // Try to restore rules in case of error
    try {
      console.log('🔧 Attempting to restore original rules...');
      const originalRules = await fs.readFile('firestore.rules.backup', 'utf8');
      await fs.writeFile('firestore.rules', originalRules);
      await runCommand('firebase deploy --only firestore:rules --project eco-chain-13932', 'Restoring rules after error');
      await fs.unlink('firestore.rules.backup');
      console.log('✅ Original rules restored');
    } catch (restoreError) {
      console.error('❌ Failed to restore rules:', restoreError.message);
      console.log('⚠️ Please manually restore firestore.rules from backup');
    }
    
    process.exit(1);
  }
}

// Run the seeding process
if (require.main === module) {
  console.log('🚀 Starting Firebase database seeding with temporary rules...');
  console.log('⚠️ This will temporarily make your database permissive during seeding');
  seedDatabase();
}

module.exports = { seedDatabase };
