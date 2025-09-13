import Header from '@/components/layout/header';
import ScreeningTest from '@/components/screening-test';

export default function ScreeningTestPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <ScreeningTest />
      </main>
    </>
  );
}
