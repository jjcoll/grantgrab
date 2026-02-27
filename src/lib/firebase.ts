import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, type User } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)

const googleProvider = new GoogleAuthProvider()

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider)
  return result.user
}

export async function logOut(): Promise<void> {
  await signOut(auth)
}

export async function getHasPaidClaim(): Promise<boolean> {
  const user = auth.currentUser
  if (!user) {
    console.log('[Firebase] getHasPaidClaim: No current user')
    return false
  }

  const tokenResult = await user.getIdTokenResult()
  console.log('[Firebase] Token claims:', tokenResult.claims)
  console.log('[Firebase] hasPaid value:', tokenResult.claims.hasPaid)
  return tokenResult.claims.hasPaid === true
}

export async function refreshToken(): Promise<void> {
  const user = auth.currentUser
  if (user) {
    await user.getIdToken(true)
  }
}
