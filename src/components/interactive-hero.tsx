
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from './ui/button';
import { ArrowRight, Leaf } from 'lucide-react';

export default function InteractiveHero() {
  const [isClient, setIsClient] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // This ensures the component is mounted on the client before doing any client-side-only work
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
    if (!isClient) return {}; // Don't calculate transform on the server or before hydration
    const x = (mousePosition.x - window.innerWidth / 2) * factor;
    const y = (mousePosition.y - window.innerHeight / 2) * factor;
    return {
      transform: `translate(${x}px, ${y}px) rotate(${x / 5}deg)`,
    };
  };

  return (
    <section className="relative w-full py-24 md:py-32 flex items-center justify-center text-center overflow-hidden bg-background">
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
          className="absolute bottom-[45%] left-[25%] h-32 w-32 bg-secondary/50 rounded-full filter blur-2xl transition-transform duration-500 ease-out"
          style={parallax(0.04)}
        ></div>
         <div
          className="absolute top-[20%] right-[30%] h-40 w-40 bg-primary/10 rounded-full filter blur-3xl transition-transform duration-500 ease-out"
          style={parallax(-0.015)}
        ></div>
        
        {/* Leaf effects */}
        <Leaf className="absolute top-[5%] left-[20%] h-8 w-8 text-accent-foreground/70 transition-transform duration-500 ease-out" style={parallax(0.05)} />
        <Leaf className="absolute top-[15%] right-[10%] h-12 w-12 text-accent-foreground/50 transition-transform duration-500 ease-out" style={parallax(-0.04)} />
        <Leaf className="absolute bottom-[10%] left-[5%] h-6 w-6 text-accent-foreground/60 transition-transform duration-500 ease-out" style={parallax(0.06)} />
        <Leaf className="absolute bottom-[20%] right-[30%] h-10 w-10 text-accent-foreground/40 transition-transform duration-500 ease-out" style={parallax(-0.02)} />
        <Leaf className="absolute top-[50%] left-[40%] h-7 w-7 text-accent-foreground/50 transition-transform duration-500 ease-out" style={parallax(0.03)} />
        <Leaf className="absolute top-[60%] right-[50%] h-9 w-9 text-accent-foreground/60 transition-transform duration-500 ease-out" style={parallax(-0.05)} />

      </div>
      <div className="absolute inset-0 -z-10 h-full w-full bg-background">
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
      </div>

      <div className="container mx-auto px-4 z-10">
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 bg-gradient-to-br from-primary to-accent-foreground/80 bg-clip-text text-transparent drop-shadow-sm">
          Check Your Mental Wellness
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Take a quick, confidential screening test to better understand your emotional well-being. This is not a diagnosis, but a tool to help you reflect on your mental health.
        </p>
        <Button asChild size="lg" className="transform hover:scale-105 transition-transform">
          <Link href="/screening-test">
            Start Screening Test
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
