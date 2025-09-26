'use server';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { z } from 'zod';
import { auth } from '@/lib/firebase';

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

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
