







import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

function formatPrivateKey(key?: string) {
  return key ? key.replace(/\\n/g, '\n') : undefined;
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