import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyCcKQy5BcDiwrPVZVLAgBKj0OrSXjfwyF8',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'decisive-window-262306.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'decisive-window-262306',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'decisive-window-262306.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '767052823362',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:767052823362:web:2b042727a301ca2d1ca6db',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-393XPHD0JD',
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })
