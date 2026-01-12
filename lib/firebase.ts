import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDJMx6zDA2qxfauYZQpVyLNgxYN5KsVx-A",
  authDomain:  "billpadi-migration.firebaseapp.com",
  databaseURL: "https://billpadi-migration-default-rtdb.firebaseio.com",
  projectId: "billpadi-migration",
  storageBucket: "billpadi-migration.firebasestorage.app",
  messagingSenderId: "946353028829",
  appId: "1:946353028829:web:c393fe8505389ad70b2534",
  measurementId: "G-27RKFGSHFZ"
};

// Initialize Firebase (only once) 
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Configure Google Provider 
googleProvider.setCustomParameters({
    prompt: 'select_account'
});

export { auth, googleProvider  }; 