
'use client';

import {Link} from '@/navigation';
import { Button } from '@/components/ui/button';
import { User, Shield, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

export default function RoleSelectionPage() {
  const t = useTranslations('RoleSelectionPage');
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
      transform: `translate(${x}px, ${y}px)`,
    };
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-background p-4 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background animated-gradient">
           <div className="absolute inset-0 -z-10 opacity-50">
            <div
              className="absolute top-[10%] left-[10%] h-48 w-48 bg-primary/20 rounded-full filter blur-3xl transition-transform duration-500 ease-out"
              style={parallax(-0.03)}
            ></div>
            <div
              className="absolute bottom-[15%] right-[15%] h-56 w-56 bg-accent/30 rounded-full filter blur-3xl transition-transform duration-500 ease-out"
              style={parallax(0.02)}
            ></div>
            <div
              className="absolute bottom-[45%] left-[25%] h-32 w-32 bg-primary/10 rounded-full filter blur-2xl transition-transform duration-500 ease-out"
              style={parallax(0.04)}
            ></div>
            <div
              className="absolute top-[20%] right-[30%] h-40 w-40 bg-accent/10 rounded-full filter blur-3xl transition-transform duration-500 ease-out"
              style={parallax(-0.015)}
            ></div>
            
            {/* Leaf effects */}
            <Leaf className="absolute top-[5%] left-[20%] h-8 w-8 text-accent/70 transition-transform duration-500 ease-out" style={parallax(0.05)} />
            <Leaf className="absolute top-[15%] right-[10%] h-12 w-12 text-accent-foreground/50 transition-transform duration-500 ease-out" style={parallax(-0.04)} />
            <Leaf className="absolute bottom-[10%] left-[5%] h-6 w-6 text-accent/70 transition-transform duration-500 ease-out" style={parallax(0.06)} />
            <Leaf className="absolute bottom-[20%] right-[30%] h-10 w-10 text-accent-foreground/50 transition-transform duration-500 ease-out" style={parallax(-0.02)} />
            <Leaf className="absolute top-[50%] left-[40%] h-7 w-7 text-accent/70 transition-transform duration-500 ease-out" style={parallax(0.03)} />
            <Leaf className="absolute top-[60%] right-[50%] h-9 w-9 text-accent/70 transition-transform duration-500 ease-out" style={parallax(-0.05)} />
          </div>
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
        </div>
      <div className="text-center mb-12 z-10">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-3 bg-gradient-to-br from-primary-foreground to-primary/80 bg-clip-text text-transparent drop-shadow-sm">
          {t('title')}
        </h1>
        <p className="text-lg text-muted-foreground">{t('subtitle')}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl z-10">
        <RoleCard
          role={t('studentRole')}
          description={t('studentDescription')}
          href="/student"
          icon={<User className="h-12 w-12 text-primary" />}
        />
        <RoleCard
          role={t('adminRole')}
          description={t('adminDescription')}
          href="/admin"
          icon={<Shield className="h-12 w-12 text-primary" />}
        />
      </div>
    </div>
  );
}

function RoleCard({ role, description, href, icon }: { role: string; description: string; href: string; icon: React.ReactNode }) {
  const t = useTranslations('RoleSelectionPage');
  return (
    <Link href={href} className="group block">
      <div className="h-full bg-card p-8 rounded-lg border text-center shadow-sm transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:border-primary/50">
        <div className="flex justify-center mb-4">
          {icon}
        </div>
        <h2 className="text-2xl font-bold font-headline mb-2 text-card-foreground">{t('startAs', {role})}</h2>
        <p className="text-muted-foreground mb-6">
          {description}
        </p>
        <Button size="lg" className="w-full">
          {t('continueAs', {role})}
        </Button>
      </div>
    </Link>
  );
}
