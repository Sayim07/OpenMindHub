import LoginForm from './login-form';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Header from '@/components/layout/header';

export default function LoginPage() {
  const cookieStore = cookies();
  const userCookie = cookieStore.get('user');
  
  if (userCookie) {
    redirect('/admin');
  }

  return (
    <>
      <Header user={null} />
      <div className="flex min-h-[calc(100vh-4rem)] flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-background">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
           <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-foreground font-headline">
            Sign in to your admin account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <LoginForm />
        </div>
      </div>
    </>
  );
}
