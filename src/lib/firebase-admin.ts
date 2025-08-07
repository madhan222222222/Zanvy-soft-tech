
'use server';

import * as admin from 'firebase-admin';

let app;

if (!admin.apps.length) {
  try {
    const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
    if (!serviceAccountKey) {
        throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY environment variable is not set.');
    }
    const serviceAccount = JSON.parse(serviceAccountKey);
    app = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (error) {
    console.error('Firebase Admin initialization error:', error);
    if (error instanceof Error && error.message.includes('JSON')) {
        console.error('The FIREBASE_SERVICE_ACCOUNT_KEY might be malformed. Please ensure it is a valid JSON string.');
    }
  }
}

export const adminDb = admin.firestore();
