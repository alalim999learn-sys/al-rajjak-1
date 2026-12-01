////C:\Users\Shanon\al-rajjak-1\app\lib\cafeFirebaseAdmin.ts







import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

function formatPrivateKey(key?: string) {
  if (!key) return undefined;

  return key
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\\\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .trim();
}

export function getCafeAdminDb() {
  const existingApp = getApps().find((app) => app.name === 'cafe-admin-app');

  const cafeApp =
    existingApp ||
    initializeApp(
      {
        credential: cert({
          projectId: process.env.CAFE_FIREBASE_PROJECT_ID,
          clientEmail: process.env.CAFE_FIREBASE_CLIENT_EMAIL,
          privateKey: formatPrivateKey(process.env.CAFE_FIREBASE_PRIVATE_KEY),
        }),
      },
      'cafe-admin-app'
    );

  return getFirestore(cafeApp);
}