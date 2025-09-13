import Header from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ScreeningTestPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8 px-4 flex justify-center">
            <div className="max-w-2xl w-full">
              <Card>
                <CardHeader>
                  <CardTitle>GAD-7 Test</CardTitle>
                  <CardDescription>A 7-question screening for Generalized Anxiety Disorder.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">If you are concerned about anxiety, you can take the GAD-7 screening test. This is not a diagnosis, but a tool to help you reflect on your mental health.</p>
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
