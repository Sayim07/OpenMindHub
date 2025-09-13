import Header from '@/components/layout/header';
import Phq9Test from '@/components/phq-9-test';

export default function Phq9TestPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Phq9Test />
      </main>
    </>
  );
}
