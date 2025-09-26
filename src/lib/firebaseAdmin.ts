import admin from 'firebase-admin';

// Check if the service account JSON is provided
if (!process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
  throw new Error('The FIREBASE_SERVICE_ACCOUNT_JSON environment variable is not set. Please follow the setup instructions.');
}

// Parse the service account key from the environment variable
let serviceAccount;
try {
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
} catch (error) {
  throw new Error('Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON. Make sure it is a valid JSON string.');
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
