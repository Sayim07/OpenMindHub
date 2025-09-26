import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "studio-3653835171-cd2d7",
  appId: "1:308942655242:web:8f99739226a956848eb4f3",
  apiKey: "AIzaSyAPcQWZYL3VljaHbcyrc7ieS-U1EaK2Tbo",
  authDomain: "studio-3653835171-cd2d7.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "308942655242"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
