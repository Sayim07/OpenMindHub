
'use client';

import Header from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {Link} from '@/navigation';
import { useTranslations } from 'next-intl';

export default function ScreeningTestPage() {
  const t = useTranslations('ScreeningTestPage');
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8 px-4">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-2">
                <CardHeader>
                  <CardTitle>{t('gad7Title')}</CardTitle>
                  <CardDescription>{t('gad7Description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">{t('gad7Content')}</p>
                  <Button asChild>
                    <Link href="/screening-test/gad-7">{t('startGad7')}</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-2">
                <CardHeader>
                  <CardTitle>{t('phq9Title')}</CardTitle>
                  <CardDescription>{t('phq9Description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">{t('phq9Content')}</p>
                  <Button asChild>
                    <Link href="/screening-test/phq-9">{t('startPhq9')}</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
        </div>
      </main>
    </>
  );
}
