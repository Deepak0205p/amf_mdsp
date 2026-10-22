import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const env = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const isConfigured = Boolean(env.apiKey && env.projectId && env.appId);

if (!isConfigured && typeof window === 'undefined') {
  console.warn(
    '[firebase] Missing NEXT_PUBLIC_FIREBASE_* environment variables. ' +
      'Using placeholder config so the build can prerender; Firebase auth will not work until real values are set.'
  );
}

/**
 * Placeholder values keep `initializeApp` from throwing during prerender
 * (it rejects an empty apiKey). Real environment variables always win.
 */
const firebaseConfig = {
  apiKey: env.apiKey || 'firebase-placeholder-api-key',
  authDomain: env.authDomain || 'firebase-placeholder.firebaseapp.com',
  projectId: env.projectId || 'firebase-placeholder',
  storageBucket: env.storageBucket || 'firebase-placeholder.appspot.com',
  messagingSenderId: env.messagingSenderId || '000000000000',
  appId: env.appId || '1:000000000000:web:0000000000000000000000',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
