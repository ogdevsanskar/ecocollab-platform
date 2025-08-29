# Firebase Configuration Setup Guide

## 🔧 Getting Your Firebase Configuration

Your Firebase project `eco-chain-13932` has been initialized successfully! Now you need to get the configuration details and update your `.env.local` file.

### Step 1: Get Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/project/eco-chain-13932/overview)
2. Click on the **Settings** gear icon (⚙️) in the left sidebar
3. Select **Project settings**
4. Scroll down to the **Your apps** section
5. If you don't have a web app, click **Add app** and select the web icon (</>)
6. Give your app a name like "EcoCollab Web App"
7. Copy the Firebase configuration object

### Step 2: Update .env.local

Replace the placeholder values in your `.env.local` file with the actual values from your Firebase config:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=eco-chain-13932.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=eco-chain-13932
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=eco-chain-13932.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_actual_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_actual_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_actual_measurement_id
```

### Step 3: Available Firebase Scripts

Once you've updated the configuration, you can run these scripts:

```bash
# Deploy security rules (already done)
npm run firebase:rules

# Initialize database with sample data
npm run firebase:init
# OR
npm run db:seed

# Start local Firebase emulator for development
npm run firebase:emulator

# Deploy everything to Firebase
npm run firebase:deploy
```

### Step 4: Test Firebase Integration

1. Update your `.env.local` with the actual Firebase config
2. Restart your development server: `npm run dev`
3. Visit `http://localhost:3001/test-firebase` to test the connection
4. Run `npm run db:seed` to populate sample data

## 🚀 Current Status

✅ Firebase project initialized (eco-chain-13932)
✅ Firestore database created in asia-south1
✅ Security rules deployed successfully
✅ Firebase configuration files created
⏳ Waiting for Firebase config in .env.local
⏳ Ready to seed database with sample data

## 🔍 Firebase Project Details

- **Project ID**: eco-chain-13932
- **Project Name**: eco-chain
- **Database Region**: asia-south1
- **Console URL**: https://console.firebase.google.com/project/eco-chain-13932/overview

## 📁 Files Created/Updated

- `.firebaserc` - Firebase project configuration
- `firebase.json` - Firebase services configuration
- `firestore.rules` - Database security rules (already existed)
- `firestore.indexes.json` - Database indexes configuration

## ⚠️ Important Notes

1. Never commit your actual API keys to version control
2. The `.env.local` file is already in `.gitignore`
3. For production, use Firebase environment configuration
4. Keep your Firebase configuration secure
