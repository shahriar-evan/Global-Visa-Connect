import { initializeApp, getApps, getApp } from "firebase/app";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
// For local work only: NEXT_PUBLIC_FIRESTORE_EMULATOR=127.0.0.1:8080
const emulator = process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR;
if (emulator && !globalThis.__gvcEmulator) {
  globalThis.__gvcEmulator = true;
  const [host, port] = emulator.split(":");
  connectFirestoreEmulator(db, host, Number(port));
}
export const auth = getAuth(app);
export const storage = getStorage(app);
export default app;
