
'use client';

import { useState, useEffect } from 'react';
import {Link} from '@/navigation';
import { Button } from './ui/button';
import { ArrowRight, Leaf } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function InteractiveHero() {
  const t = useTranslations('InteractiveHero');
  const [isClient, setIsClient] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const parallax = (factor: number) => {
    if (!isClient) return {};
    const x = (mousePosition.x - window.innerWidth / 2) * factor;
    const y = (mousePosition.y - window.innerHeight / 2) * factor;
    return {
      transform: `translate(${x}px, ${y}px) rotate(${x / 5}deg)`,
    };
  };

  return (
    <section className="relative w-full py-24 md:py-32 flex items-center justify-center text-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
         {/* Blurry gradient shapes */}
        <div
          className="absolute top-[10%] left-[10%] h-48 w-48 bg-primary/20 rounded-full filter blur-3xl transition-transform duration-500 ease-out opacity-50"
          style={parallax(-0.03)}
        ></div>
        <div
          className="absolute bottom-[15%] right-[15%] h-56 w-56 bg-accent/30 rounded-full filter blur-3xl transition-transform duration-500 ease-out opacity-50"
          style={parallax(0.02)}
        ></div>
         <div
          className="absolute bottom-[45%] left-[25%] h-32 w-32 bg-primary/10 rounded-full filter blur-2xl transition-transform duration-500 ease-out opacity-50"
          style={parallax(0.04)}
        ></div>
         <div
          className="absolute top-[20%] right-[30%] h-40 w-40 bg-accent/10 rounded-full filter blur-3xl transition-transform duration-500 ease-out opacity-50"
          style={parallax(-0.015)}
        ></div>
        
        {/* Grid pattern */}
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-50"></div>
      </div>
      
      {/* Leaf effects - Placed on a higher z-index */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <Leaf className="absolute top-[5%] -left-10 h-8 w-8 text-primary/70 animate-float-left-to-right" style={{animationDuration: '25s'}} />
        <Leaf className="absolute top-[15%] -right-10 h-12 w-12 text-accent/70 animate-float-right-to-left" style={{animationDuration: '30s', animationDelay: '5s'}} />
        <Leaf className="absolute bottom-[10%] -left-10 h-6 w-6 text-green-400/70 animate-float-left-to-right" style={{animationDuration: '28s', animationDelay: '2s'}} />
        <Leaf className="absolute bottom-[20%] -right-10 h-10 w-10 text-orange-400/70 animate-float-right-to-left" style={{animationDuration: '22s', animationDelay: '8s'}} />
        <Leaf className="absolute top-[50%] -left-10 h-7 w-7 text-accent/70 animate-float-left-to-right" style={{animationDuration: '35s', animationDelay: '1s'}} />
        <Leaf className="absolute top-[60%] -right-10 h-9 w-9 text-primary/70 animate-float-right-to-left" style={{animationDuration: '20s'}} />
        <Leaf className="absolute top-[30%] -left-10 h-9 w-9 text-orange-400/70 animate-float-left-to-right" style={{animationDuration: '18s', animationDelay: '3s'}} />
        <Leaf className="absolute bottom-[40%] -right-10 h-8 w-8 text-green-400/70 animate-float-right-to-left" style={{animationDuration: '26s', animationDelay: '7s'}} />
        <Leaf className="absolute top-[70%] -left-10 h-10 w-10 text-primary/70 animate-float-left-to-right" style={{animationDuration: '29s', animationDelay: '4s'}} />
        <Leaf className="absolute top-[85%] -right-10 h-7 w-7 text-accent/70 animate-float-right-to-left" style={{animationDuration: '24s', animationDelay: '6s'}} />
      </div>

      <div className="container mx-auto px-4 z-20">
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent drop-shadow-sm">
          {t('title')}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          {t('description')}
        </p>
        <Button asChild size="lg" className="transform hover:scale-105 transition-transform">
          <Link href="/screening-test">
            {t('ctaButton')}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
