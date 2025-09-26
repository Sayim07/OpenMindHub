import admin from 'firebase-admin';

// Check if the app is already initialized to prevent duplicates
if (!admin.apps.length) {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  if (serviceAccountJson) {
    try {
      const serviceAccount = JSON.parse(serviceAccountJson);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      console.log("Firebase Admin SDK initialized successfully.");
    } catch (error: any) {
      console.error("Error parsing FIREBASE_SERVICE_ACCOUNT_JSON:", error.message);
      throw new Error("Failed to initialize Firebase Admin SDK. Please ensure FIREBASE_SERVICE_ACCOUNT_JSON is a valid JSON string.");
    }
  } else {
    console.warn("FIREBASE_SERVICE_ACCOUNT_JSON is not set. Firebase Admin SDK is not initialized.");
    // To prevent the app from crashing in development if the admin SDK is not strictly needed everywhere,
    // we don't throw an error here, but functions requiring it will fail.
    // The server action for sign-up will now throw a more specific error.
  }
}

export const firebaseAdmin = admin;
