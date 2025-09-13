import Header from '@/components/layout/header';
import ScreeningTest from '@/components/screening-test';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ScreeningTestPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8 px-4">
            <ScreeningTest />
            <div className="max-w-2xl mx-auto mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>GAD-7 Test</CardTitle>
                  <CardDescription>A more specific screening for Generalized Anxiety Disorder.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">If you are concerned about anxiety, you can take the 7-question GAD-7 screening test.</p>
                  <Button asChild>
                    <Link href="/screening-test/gad-7">Start GAD-7 Test</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
        </div>
      </main>
    </>
  );
}
