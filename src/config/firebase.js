import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBnsgu-lUoftlgmTQKu6qvs7jt66O3BsQQ",
  authDomain: "student-skill-tracker-9fca0.firebaseapp.com",
  projectId: "student-skill-tracker-9fca0",
  storageBucket: "student-skill-tracker-9fca0.firebasestorage.app",
  messagingSenderId: "769913889387",
  appId: "1:769913889387:web:1dd7a5b078b3929e07472e",
  measurementId: "G-0HJ42FMHN7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Analytics (conditionally initialized if supported in browser environment)
let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
}).catch((err) => console.log('Analytics initialization error:', err));

export { app, auth, analytics };
