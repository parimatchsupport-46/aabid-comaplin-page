# Firebase Setup Guide (User Panel & Admin Panel)

Is project me user panel (`index.html`) se data **Firebase Firestore** me save hota hai aur admin panel (`admin/index.html`) me wahi data show hota hai. Firebase credentials **Environment Variables** se automatically load hote hain.

---

## Step 1: Firebase Project Create Karein

1. [Firebase Console](https://console.firebase.google.com/) open karein.
2. **Add project** par click karein aur project ka naam dein (e.g., `complaint-panel`).
3. Project create hone ke baad, Dashboard par **Web (`</>`)** icon par click karke ek Web App register karein.
4. App register hone par aapko `firebaseConfig` milega, jisme ye 6 values hongi:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`

In 6 values ko note kar lein — inhe Step 3 me Environment Variables me dalna hai.

---

## Step 2: Firestore Database Enable Karein

1. Firebase Console ke left sidebar me **Build > Firestore Database** par jayein.
2. **Create database** par click karein.
3. Location select karein (e.g., `asia-south1` Mumbai) aur **Start in production mode** ya **test mode** choose karein.
4. **Rules** tab me ja kar ye rules set kar dein (taki User Panel complaints save kar sake aur Admin Panel read kar sake):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /complaints/{document=**} {
      allow read, create: if true;
      allow update, delete: if false;
    }
  }
}
```

5. **Publish** button par click karein.

---

## Step 3: Environment Variables Set Karein (Vercel)

Vercel dashboard me apne project ke **Settings > Environment Variables** me ye 6 variables add karein:

| Environment Variable Name | Value (from `firebaseConfig`) |
| --- | --- |
| `FIREBASE_API_KEY` | Your `apiKey` |
| `FIREBASE_AUTH_DOMAIN` | Your `authDomain` |
| `FIREBASE_PROJECT_ID` | Your `projectId` |
| `FIREBASE_STORAGE_BUCKET` | Your `storageBucket` |
| `FIREBASE_MESSAGING_SENDER_ID` | Your `messagingSenderId` |
| `FIREBASE_APP_ID` | Your `appId` |

### Vercel Build Settings:
- **Build Command:** `npm run build`
- **Output Directory:** `.` (ya blank chhod dein)

Jab bhi aap Vercel par deploy karenge, `npm run build` automatically `generate-config.js` run karega aur environment variables se `firebase-config.js` generate kar dega.

---

## Step 4: Local Testing (Optional)

Agar aap locally test karna chahte hain:

1. `.env.example` ko copy karke `.env` file banayein:
   ```bash
   cp .env.example .env
   ```
2. `.env` file me apni Firebase values fill karein.
3. Config generate karne ke liye run karein:
   ```bash
   npm run build
   ```
4. Ab kisi bhi local server (jaise `python3 -m http.server 8000`) se `index.html` aur `admin/index.html` open karke test kar sakte hain.

---

## Collection Structure (`complaints`)

Har submitted complaint Firestore ke `complaints` collection me is format me save hoti hai:

```json
{
  "name": "User Name",
  "mobile": "9876543210",
  "email": "user@example.com",
  "amount": "5000",
  "image": "data:image/jpeg;base64,...",
  "timestamp": "2026-12-04T12:00:00.000Z",
  "createdAt": "Firestore ServerTimestamp"
}
```
