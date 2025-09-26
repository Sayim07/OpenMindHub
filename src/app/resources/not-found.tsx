import Link from 'next/link'
import Header from '@/components/layout/header'
import { Button } from '@/components/ui/button'
import { Frown } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <Frown className="w-16 h-16 text-primary mb-4" />
        <h2 className="text-4xl font-bold mb-2 font-headline">Resource Not Found</h2>
        <p className="text-muted-foreground mb-6 max-w-md">
          Sorry, we couldn't find the resource you were looking for. It might have been moved or deleted.
        </p>
        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/student">Return to MindScreen Resource Hub</Link>
        </Button>
      </div>
    </>
  )
}
