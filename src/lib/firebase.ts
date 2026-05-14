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
  browserLocalPersistence,
  setPersistence,
  type User,
} from 'firebase/auth';
import { getFirestore, doc, getDoc, updateDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';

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
  // Use local persistence for faster re-auth on return visits
  setPersistence(auth, browserLocalPersistence).catch(() => {});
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
  return signInWithPopup(a, googleProvider);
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
      sub.status !== 'cancelled' && sub.status !== 'expired' &&
      (!sub.endDate || new Date() <= (sub.endDate?.toDate?.() ?? new Date())),
  };
}

export async function handleRedirectResult() {
  const a = ensureAuth();
  // Fast-path: skip redirect check if user is already authenticated
  // This saves ~1-2 seconds on return visits
  if (a.currentUser) return null;
  return getRedirectResult(a);
}

// ── Session Security Helpers ──

/** Generate a random session ID for this browser tab */
function generateSessionId(): string {
  const arr = new Uint8Array(16);
  crypto.getRandomValues(arr);
  return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

// Store the session ID for this tab
let _webSessionId = '';

/** Write this browser tab's session to Firestore so Flutter can detect the conflict */
export async function setActiveSession(uid: string): Promise<string> {
  const firestore = ensureDb();
  if (!_webSessionId) {
    _webSessionId = generateSessionId();
  }
  await updateDoc(doc(firestore, 'users', uid), {
    'activeSession': {
      'sessionId': _webSessionId,
      'platform': 'web',
      'startedAt': serverTimestamp(),
    },
  });
  return _webSessionId;
}

/** Watch activeSession field for real-time conflict detection on web */
export function watchActiveSession(
  uid: string,
  onConflict: (isConflict: boolean) => void
): () => void {
  const firestore = ensureDb();
  return onSnapshot(doc(firestore, 'users', uid), (snapshot) => {
    const data = snapshot.data();
    if (!data?.activeSession) return;
    const remoteId = data.activeSession.sessionId || '';
    if (remoteId && remoteId !== _webSessionId) {
      onConflict(true);
    } else {
      onConflict(false);
    }
  });
}

export { auth, db };
