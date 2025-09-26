import RegisterForm from './register-form';
import Header from '@/components/layout/header';

export default function RegisterPage() {
  return (
    <>
      <Header user={null} />
      <div className="flex min-h-[calc(100vh-4rem)] flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-background">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
           <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-foreground font-headline">
            Create a new admin account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <RegisterForm />
        </div>
      </div>
    </>
  );
}
