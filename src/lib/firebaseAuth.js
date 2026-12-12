import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || '',
};

let cachedAuth = null;
let cachedGoogleProvider = null;

/**
 * Returns true when all required Firebase client environment variables exist.
 */
export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
  );
}

/**
 * Lazily initializes and caches the Firebase Auth instance and Google provider.
 */
export function getFirebaseAuthClient() {
  if (!isFirebaseConfigured()) {
    return { auth: null, googleProvider: null };
  }

  if (!cachedAuth) {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    cachedAuth = getAuth(app);
  }

  if (!cachedGoogleProvider) {
    const provider = new GoogleAuthProvider();
    provider.addScope('email');
    provider.addScope('profile');
    provider.setCustomParameters({ prompt: 'select_account' });
    cachedGoogleProvider = provider;
  }

  return { auth: cachedAuth, googleProvider: cachedGoogleProvider };
}

/**
 * Maps Firebase Auth error codes to concise, user-friendly guidance.
 */
export function formatFirebaseAuthError(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing authorization.';
    case 'auth/cancelled-popup-request':
      return 'Sign-in request was cancelled. Click Continue with Google to retry.';
    case 'auth/popup-blocked':
      return 'Pop-up window was blocked by your browser. Redirecting to Google Sign-In...';
    case 'auth/unauthorized-domain':
      if (typeof window !== 'undefined' && window.location.hostname === '127.0.0.1') {
        return 'Open the portal at http://localhost:5173/login (or your authorized domain) for Google Sign-In.';
      }
      return 'This domain is not yet authorized in Firebase Authentication settings.';
    case 'auth/operation-not-allowed':
      return 'Google Sign-In is not enabled for this Firebase project.';
    case 'auth/network-request-failed':
      return 'Unable to reach Google sign-in servers. Check your internet connection and retry.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using another sign-in method.';
    default:
      return error?.message || 'Unable to complete Google sign-in. Please try again.';
  }
}

/**
 * Opens Google Sign-In popup for Volunteer authorization, falling back to redirect if popups are blocked.
 */
export async function signInVolunteerWithGoogle() {
  const { auth, googleProvider } = getFirebaseAuthClient();
  if (!auth || !googleProvider) {
    throw new Error('Firebase Google authorization is not configured in environment variables.');
  }

  try {
    const credential = await signInWithPopup(auth, googleProvider);
    return { redirected: false, user: credential.user };
  } catch (error) {
    if (
      error?.code === 'auth/popup-blocked' ||
      error?.code === 'auth/operation-not-supported-in-this-environment'
    ) {
      await signInWithRedirect(auth, googleProvider);
      return { redirected: true, user: null };
    }
    throw new Error(formatFirebaseAuthError(error), { cause: error });
  }
}

/**
 * Signs out the active Firebase Volunteer user if configured.
 */
export async function signOutFirebaseVolunteer() {
  const { auth } = getFirebaseAuthClient();
  if (!auth || !auth.currentUser) return;
  await signOut(auth);
}

/**
 * Subscribes to Firebase auth state and resolves any pending OAuth redirect result.
 */
export function subscribeVolunteerAuth({ onUserChange, onRedirectUser, onError } = {}) {
  const { auth } = getFirebaseAuthClient();
  if (!auth) {
    return () => {};
  }

  let active = true;

  getRedirectResult(auth)
    .then((result) => {
      if (active && result?.user) {
        onRedirectUser?.(result.user);
      }
    })
    .catch((error) => {
      if (
        active &&
        error?.code &&
        error.code !== 'auth/null-user' &&
        error.code !== 'auth/no-auth-event'
      ) {
        onError?.(formatFirebaseAuthError(error));
      }
    });

  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (active) {
      onUserChange?.(user || null);
    }
  });

  return () => {
    active = false;
    unsubscribe();
  };
}
