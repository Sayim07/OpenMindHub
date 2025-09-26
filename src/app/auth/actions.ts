'use server';

import { signInWithEmailAndPassword, getAuth } from 'firebase/auth';
import { z } from 'zod';
import { app } from '@/lib/firebase';
import { firebaseAdmin } from '@/lib/firebaseAdmin';
import { AuthError } from 'firebase-admin/auth';

const auth = getAuth(app);

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['student', 'admin']),
});

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function signUp(values: z.infer<typeof signUpSchema>) {
  try {
    const userRecord = await firebaseAdmin.auth().createUser({
      email: values.email,
      password: values.password,
      emailVerified: false, // You might want to implement an email verification flow
      disabled: false,
    });

    // Set custom claim for the user's role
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


export async function signIn(values: z.infer<typeof signInSchema>) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
    return { success: true, userId: userCredential.user.uid };
  } catch (error: any) {
    let errorMessage = "An unknown error occurred.";
    if (error.code) {
        switch(error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                errorMessage = "Invalid email or password. Please check your credentials and try again.";
                break;
            case 'auth/user-disabled':
                errorMessage = "This account has been disabled.";
                break;
            default:
                errorMessage = "An error occurred during sign-in. Please try again later.";
        }
    }
    return { error: errorMessage };
  }
}
