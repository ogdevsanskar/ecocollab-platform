# 🔥 Firebase Setup Complete Guide

## ✅ What's Already Done

1. **Firebase CLI Installed**: Version 14.12.0 ✅
2. **Firebase Package Installed**: v12.1.0 ✅  
3. **Project Initialized**: Project ID `eco-chain-13932` ✅
4. **Firestore Rules Deployed**: Security rules are active ✅
5. **Database Schema Ready**: Complete TypeScript interfaces ✅

## 🔧 Next Steps to Complete Setup

### Step 1: Get Firebase Configuration from Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `eco-chain-13932`
3. Go to **Project Settings** (gear icon) → **General** tab
4. Scroll down to **Your apps** section
5. Click on the web app (</>) or **Add app** if none exists
6. Copy the Firebase configuration object

### Step 2: Update Environment Variables

Replace the placeholder values in `.env.local` with your actual Firebase config:

```bash
# Update these values from Firebase Console
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy... (your actual API key)
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=eco-chain-13932.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=eco-chain-13932
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=eco-chain-13932.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=... (your actual sender ID)
NEXT_PUBLIC_FIREBASE_APP_ID=1:...:web:... (your actual app ID)
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-... (your actual measurement ID)
```

### Step 3: Run Firebase Scripts

Once you have the correct configuration, run these commands:

```bash
# Test Firebase connection
npm run firebase:test

# Initialize database with sample data
npm run firebase:init

# Or alternatively
npm run db:seed

# Start Firebase emulator (optional for local development)
npm run firebase:emulator
```

## 📋 Available Firebase Scripts

| Command | Description |
|---------|-------------|
| `npm run firebase:init` | Initialize database with sample data |
| `npm run firebase:rules` | Deploy Firestore security rules |
| `npm run firebase:emulator` | Start local Firebase emulator |
| `npm run db:seed` | Add sample projects and users |
| `npm run firebase:login` | Login to Firebase CLI |
| `npm run firebase:deploy` | Deploy entire Firebase project |

## 🧪 Testing Your Setup

1. **Test Firebase Connection**:
   ```bash
   npm run firebase:test
   ```

2. **Check Firebase Test Page**:
   Visit: http://localhost:3001/test-firebase

3. **Verify Database Operations**:
   - Create a test project
   - Add sample data
   - Check Firestore console

## 🛡️ Security Rules Status

Your Firestore security rules are already deployed and include:

- ✅ User authentication requirements
- ✅ Project creation permissions  
- ✅ Donation tracking security
- ✅ Comment moderation rules
- ✅ Admin-only configuration access

## 📊 Sample Data Available

When you run `npm run db:seed`, you'll get:

### Projects
- **Amazon Rainforest Restoration** - $1.875M raised of $2.5M goal
- **Ocean Plastic Cleanup Technology** - $3.2M raised of $5M goal

### Users
- **Dr. Maria Santos** - Environmental scientist profile

### App Configuration
- Platform statistics
- Featured projects
- Welcome announcements

## 🚀 Next Development Steps

1. **Complete Firebase Config** (Step 1-2 above)
2. **Run Database Seeding** (`npm run db:seed`)
3. **Test Application** (visit http://localhost:3001)
4. **Customize Sample Data** (edit `scripts/init-firebase.js`)
5. **Add Authentication** (implement login/signup)
6. **Deploy to Production** (`firebase deploy`)

## 🔍 Troubleshooting

### Common Issues:

1. **"Firebase config not found"**
   - Check `.env.local` has correct values
   - Restart dev server after config changes

2. **"Permission denied"**
   - Verify Firestore rules are deployed
   - Check user authentication status

3. **"Project not found"**
   - Confirm project ID in `.env.local` matches Firebase console
   - Verify Firebase CLI is logged in (`firebase login`)

### Debug Commands:

```bash
# Check Firebase login status
firebase auth:list

# Verify project connection
firebase projects:list

# Test Firestore rules
firebase firestore:rules:list
```

## 📞 Support

If you encounter issues:
1. Check the [Firebase Documentation](https://firebase.google.com/docs)
2. Review the browser console for error messages  
3. Verify all environment variables are set correctly
4. Test with Firebase emulator first (`npm run firebase:emulator`)

---

**Status**: 🟡 Firebase infrastructure ready - waiting for configuration values to complete setup
