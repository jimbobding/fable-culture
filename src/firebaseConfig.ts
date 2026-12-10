// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";
import { getAuth, connectAuthEmulator } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCpciMZCViS_0Y0L3X5-DE2AxU6wi6kGy4",
  authDomain: "fable-914e1.firebaseapp.com",
  projectId: "fable-914e1",
  storageBucket: "fable-914e1.firebasestorage.app",
  messagingSenderId: "1999068364",
  appId: "1:1999068364:web:9923a99d85cdd2a4a33669",
};

// Initialize Firebase
export const useFirebaseEmulators =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS === "true";

const app = initializeApp(
  useFirebaseEmulators
    ? {
        apiKey: "demo-api-key",
        projectId: "demo-fable-culture",
        authDomain: "demo-fable-culture.firebaseapp.com",
        storageBucket: "demo-fable-culture.appspot.com",
        appId: "demo-fable-culture",
      }
    : firebaseConfig
);

// Export Firestore and Storage for use in your app
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

if (useFirebaseEmulators) {
  if (!auth.emulatorConfig) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099");
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
    connectStorageEmulator(storage, "127.0.0.1", 9199);
  }
}
