'use server';

import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { z } from 'zod';
import { app } from '@/lib/firebase'; // We need to initialize the app

// Not a real server implementation of auth
const getAuthClient = () => getAuth(app);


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
    const auth = getAuthClient();
    const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
    // In a real app, you'd set a custom claim for the role here using a backend function.
    // For this prototype, we'll just log it.
    console.log(`User created with role: ${values.role}`);
    return { success: true, userId: userCredential.user.uid };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function signIn(values: z.infer<typeof signInSchema>) {
  try {
    const auth = getAuthClient();
    const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
    return { success: true, userId: userCredential.user.uid };
  } catch (error: any) {
    let errorMessage = "An unknown error occurred.";
    // Firebase provides error codes that can be used to give more specific feedback.
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMessage = "Invalid email or password. Please try again.";
    }
    return { error: errorMessage };
  }
}
