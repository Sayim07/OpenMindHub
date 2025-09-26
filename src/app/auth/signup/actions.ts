'use server';

import { z } from 'zod';
import { firebaseAdmin } from '@/lib/firebaseAdmin';

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['student', 'admin']),
});

export async function signUp(values: z.infer<typeof signUpSchema>) {
  // Guard clause to ensure admin is initialized
  if (!firebaseAdmin.apps.length) {
    console.error("Firebase Admin SDK is not initialized. Sign-up cannot proceed.");
    return { error: "Server configuration error. Please contact support." };
  }

  try {
    const userRecord = await firebaseAdmin.auth().createUser({
      email: values.email,
      password: values.password,
      emailVerified: false, 
      disabled: false,
    });

    await firebaseAdmin.auth().setCustomUserClaims(userRecord.uid, { role: values.role });

    return { success: true, userId: userRecord.uid };
  } catch (error: any) {
    let errorMessage = "An unknown error occurred during sign-up.";
    if (error.code) {
        switch(error.code) {
            case 'auth/email-already-exists':
                errorMessage = "This email address is already in use by another account.";
                break;
            case 'auth/invalid-password':
                errorMessage = "The password must be a string with at least six characters.";
                break;
            default:
                errorMessage = error.message;
        }
    }
    return { error: errorMessage };
  }
}
