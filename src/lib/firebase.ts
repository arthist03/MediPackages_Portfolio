import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

// Same Firebase project as the mobile app and admin panel
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Only initialize if config is present (prevents crashing non-subscribe pages)
const isConfigured = !!firebaseConfig.apiKey && !!firebaseConfig.projectId;

let app: ReturnType<typeof initializeApp> | null = null;
let auth: ReturnType<typeof getAuth> | null = null;
let db: ReturnType<typeof getFirestore> | null = null;

if (isConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);

  // Handle redirect result (for production Google Sign-In)
  getRedirectResult(auth).catch(() => {});
}

const googleProvider = new GoogleAuthProvider();

function ensureAuth() {
  if (!auth) throw new Error('Firebase not configured. Add VITE_FIREBASE_* to .env');
  return auth;
}

function ensureDb() {
  if (!db) throw new Error('Firebase not configured. Add VITE_FIREBASE_* to .env');
  return db;
}

// ── Auth helpers ──

export async function signInWithGoogle() {
  const a = ensureAuth();
  // Use popup on localhost, redirect on production (avoids COOP issues)
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return signInWithPopup(a, googleProvider);
  }
  // Redirect-based login — page reloads after Google auth completes
  return signInWithRedirect(a, googleProvider);
}

export async function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(ensureAuth(), email, password);
}

export async function signOut() {
  return fbSignOut(ensureAuth());
}

export function onAuthChange(callback: (user: User | null) => void) {
  if (!auth) {
    // Not configured — just report null immediately
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

// ── Firestore helpers ──

export async function getUserSubscription(uid: string) {
  const firestore = ensureDb();
  const userDoc = await getDoc(doc(firestore, 'users', uid));
  const data = userDoc.data();
  if (!data) return null;

  const sub = data.subscription || {};
  return {
    plan: sub.plan || 'free',
    status: sub.status || 'none',
    endDate: sub.endDate?.toDate?.() || null,
    trialEndDate: sub.trialEndDate?.toDate?.() || null,
    grantedBy: sub.grantedBy || null,
    razorpaySubscriptionId: sub.razorpaySubscriptionId || null,
    isPro: (sub.plan === 'pro' || sub.plan === 'trial') && 
      (!sub.endDate || new Date() <= (sub.endDate?.toDate?.() ?? new Date())),
  };
}

export { auth, db };
