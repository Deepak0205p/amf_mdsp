import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

function getFirebaseAdmin(): App | null {
  // firebase-admin v14: use getApps()/initializeApp() from the modular entrypoints
  const existing = getApps();
  if (existing.length > 0) {
    return existing[0];
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY
    ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
    : undefined;

  if (projectId && clientEmail && privateKey) {
    return initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  }

  // Fallback to application default credentials if available
  if (projectId) {
    return initializeApp({ projectId });
  }

  return null;
}

export function getFirestoreDb(): Firestore | null {
  try {
    const app = getFirebaseAdmin();
    if (!app) return null;
    return getFirestore(app);
  } catch (error) {
    console.warn('Firebase Admin initialization skipped or missing credentials:', error);
    return null;
  }
}

export function getFirebaseAuth(): Auth | null {
  try {
    const app = getFirebaseAdmin();
    if (!app) return null;
    return getAuth(app);
  } catch (error) {
    console.warn('Firebase Admin initialization skipped or missing credentials:', error);
    return null;
  }
}
