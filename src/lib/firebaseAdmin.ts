
import admin from 'firebase-admin';

// Check if the service account JSON is provided
if (!process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
  throw new Error('The FIREBASE_SERVICE_ACCOUNT_JSON environment variable is not set. Please go to your Firebase project settings, generate a new private key for the service account, and add it to your .env file.');
}

// Parse the service account key from the environment variable
let serviceAccount;
try {
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
} catch (error) {
  console.error("Error parsing FIREBASE_SERVICE_ACCOUNT_JSON:", error);
  throw new Error('Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON. Make sure it is a valid JSON string copied from your Firebase project settings.');
}


// Initialize Firebase Admin SDK if not already initialized
if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (error: any) {
    console.error('Firebase Admin Initialization Error:', error);
    throw new Error(`Failed to initialize Firebase Admin: ${error.message}`);
  }
}

export default admin;
