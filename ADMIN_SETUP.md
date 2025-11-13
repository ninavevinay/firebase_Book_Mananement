# 🔧 Admin Setup Guide - For App Owner

## Quick Setup Checklist

Before other users can use the app, you must configure:

1. ✅ Firestore Security Rules
2. ✅ Firebase Authentication (Anonymous or Email/Password)
3. ✅ Share the live URL with users

---

## Step 1: Configure Firestore Security Rules

### Option A: Allow All Users (Development/Testing)

**URL:** https://console.firebase.google.com/

1. Select your project: **app-book-b01ce**
2. Navigate to: **Build → Firestore Database**
3. Click the **Rules** tab
4. Replace all existing rules with:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

5. Click **Publish**

**Result:** Any user can read/write any data (use only for development/testing)

---

### Option B: Require Authentication (Recommended)

1. Navigate to: **Build → Firestore Database → Rules**
2. Replace rules with:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /books/{bookId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Click **Publish**

**Result:** Only authenticated users can access the app.

---

## Step 2: Enable Authentication Provider

Choose ONE authentication method:

### A. Anonymous Authentication (Easiest)

1. Navigate to: **Build → Authentication**
2. Click **Sign-in method** tab
3. Click **Anonymous**
4. Toggle **Enable** (turn ON)
5. Click **Save**

**Result:** Users automatically sign in anonymously. No sign-up needed.

### B. Email/Password (Recommended for Production)

1. Navigate to: **Build → Authentication**
2. Click **Sign-in method** tab
3. Click **Email/Password**
4. Toggle **Enable** (turn ON)
5. Toggle **Enable email link (passwordless sign-in)** if you want (optional)
6. Click **Save**

**Result:** Users can create accounts or sign in with email/password.

**Note:** The current app doesn't have a sign-in UI, so this requires code changes (can be added if needed).

### C. Google Sign-In (Optional)

1. Navigate to: **Build → Authentication → Sign-in method**
2. Click **Google**
3. Toggle **Enable**
4. Provide support email and project name
5. Click **Save**

---

## Step 3: Share with Other Users

Send other users this link and the USER_GUIDE.md:

```
Live App URL: https://app-book-b01ce.web.app
User Guide: https://github.com/CS23022/javascirpt/blob/main/book_app/USER_GUIDE.md
```

Or simply share: **https://app-book-b01ce.web.app**

---

## Troubleshooting

### Users see "Missing or insufficient permissions"

**Solution:**

1. Check Firestore rules are published (see Step 1)
2. Check an auth provider is enabled (see Step 2)
3. Verify the `books` collection exists in Firestore:
   - Go to **Firestore Database**
   - You should see a `books` collection
   - If it doesn't exist, click **+ Start Collection**, name it `books`, add a dummy document

### Users can't add/delete books

1. Check Firestore rules allow `write` permission (see Step 1, Option B)
2. Verify auth provider is enabled (see Step 2)
3. Check browser console for specific error (F12)

### Custom Domain (Optional)

To use a custom domain instead of `app-book-b01ce.web.app`:

1. Firebase Console → **Hosting**
2. Click **Custom domains**
3. Click **Add custom domain**
4. Follow the DNS setup instructions
5. Verify and deploy

---

## Monitoring Usage

### View Active Users

1. Firebase Console → **Analytics** (if enabled)
2. See real-time and historical user data

### View Firestore Data

1. Firebase Console → **Firestore Database**
2. Click **books** collection
3. View all documents and data
4. Manually edit or delete if needed

---

## Update the App (Redeploy)

To push new code changes to the live site:

```bash
cd /home/vinay/Desktop/javascirpt/book_app

# Make code changes locally

# Test locally
npm start

# Build for production
npm run build

# Deploy to Firebase Hosting
firebase deploy
```

Your live site will update in ~30 seconds.

---

## Optional: Add Sign-In UI

If you want users to create accounts instead of using anonymous auth, I can add:

- Email/Password sign-up form
- Sign-in page
- Sign-out button
- User profile/dashboard

Contact me to implement these features.

---

## Security Best Practices

1. ✅ Use authentication rules (don't allow completely open access in production)
2. ✅ Regularly review Firestore data for integrity
3. ✅ Monitor for unusual activity in Analytics
4. ✅ Use Firebase Security Rules to restrict data access
5. ✅ Consider rate limiting if you expect many users

---

**Setup completed on:** November 13, 2025
