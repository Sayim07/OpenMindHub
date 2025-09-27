import {Link} from '@/navigation';
import Header from '@/components/layout/header'
import { Button } from '@/components/ui/button'
import { Frown } from 'lucide-react'
import {useTranslations} from 'next-intl';

export default function NotFound() {
  const t = useTranslations('NotFound');
  return (
    <>
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <Frown className="w-16 h-16 text-primary mb-4" />
        <h2 className="text-4xl font-bold mb-2 font-headline">{t('title')}</h2>
        <p className="text-muted-foreground mb-6 max-w-md">
          {t('description')}
        </p>
        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/student">{t('returnButton')}</Link>
        </Button>
      </div>
    </>
  )
}
