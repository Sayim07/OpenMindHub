
import admin from 'firebase-admin';

let firebaseAdmin: typeof admin | null = null;

if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    }
    firebaseAdmin = admin;
  } catch (error) {
    console.error("Error initializing Firebase Admin SDK:", error);
    console.error("FIREBASE_SERVICE_ACCOUNT_JSON might be malformed.");
    firebaseAdmin = null;
  }
} else {
  console.warn("FIREBASE_SERVICE_ACCOUNT_JSON is not set. Firebase Admin features will be disabled.");
}

export default firebaseAdmin;
