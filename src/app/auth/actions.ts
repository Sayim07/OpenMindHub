'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { app as firebaseApp } from '@/lib/firebase';
import firebaseAdmin from '@/lib/firebaseAdmin';

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function signUp(values: z.infer<typeof signUpSchema>) {
  if (!firebaseAdmin) {
    return { error: 'The server is not configured for Firebase Admin. Cannot create an admin account.' };
  }

  try {
    const validatedData = signUpSchema.parse(values);
    const { email, password } = validatedData;
    
    // Create user in Firebase Auth
    const userRecord = await firebaseAdmin.auth().createUser({
      email,
      password,
      emailVerified: true, // You might want to implement an email verification flow
    });

    // Set custom claim to identify user as an admin
    await firebaseAdmin.auth().setCustomUserClaims(userRecord.uid, { role: 'admin' });

    return { success: true };
  } catch (error: any) {
    let errorMessage = 'An unexpected error occurred.';
    if (error.code === 'auth/email-already-exists') {
        errorMessage = 'This email address is already in use.';
    } else if (error instanceof z.ZodError) {
        errorMessage = error.errors.map(e => e.message).join(', ');
    } else if (error.message) {
        errorMessage = error.message;
    }
    return { error: errorMessage };
  }
}

export async function signIn(values: z.infer<typeof signInSchema>) {
   try {
    const validatedData = signInSchema.parse(values);
    const { email, password } = validatedData;

    const auth = getAuth(firebaseApp);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const idToken = await user.getIdToken(true);
    const idTokenResult = await user.getIdTokenResult();
    const userRole = idTokenResult.claims.role;

    if (userRole !== 'admin') {
      return { error: 'You do not have administrative privileges.' };
    }

    const userWithRole = {
        ...JSON.parse(JSON.stringify(user)),
        role: userRole,
    };

    cookies().set('user', JSON.stringify(userWithRole), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24, // 1 day
        path: '/',
    });

  } catch (error: any) {
    let errorMessage = 'An unexpected error occurred.';
    if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password.';
    } else if (error instanceof z.ZodError) {
        errorMessage = error.errors.map(e => e.message).join(', ');
    } else if (error.message) {
        errorMessage = error.message;
    }
    return { error: errorMessage };
  }

  redirect('/admin');
}

export async function logout() {
  cookies().delete('user');
  redirect('/auth/login');
}
