
'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Smile, Voicemail, Ear, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useOnScrollFadeIn } from '@/hooks/useOnScrollFadeIn';

export default function FeaturesSection() {
    const t = useTranslations('FeaturesSection');
    const { ref, style } = useOnScrollFadeIn();

    const features = [
      {
        id: 'face-expression',
        icon: <Smile className="h-10 w-10 text-primary" />,
        title: t('faceTitle'),
        description: t('faceDescription'),
        isInteractive: true,
        dialog: {
            title: t('dialogTitle'),
            description: t('dialogDescription'),
        }
      },
      {
        id: 'audio-analysis',
        icon: <Voicemail className="h-10 w-10 text-primary" />,
        title: t('audioTitle'),
        description: t('audioDescription'),
        isInteractive: true,
        dialog: {
            title: t('dialogTitle'),
            description: t('dialogDescription'),
        }
      },
      {
        id: 'audio-chat',
        icon: <Ear className="h-10 w-10 text-primary" />,
        title: t('chatTitle'),
        description: t('chatDescription'),
        isInteractive: true,
        dialog: {
            title: t('dialogTitle'),
            description: t('dialogDescription'),
        }
      },
      {
        id: 'human-experience',
        icon: <Users className="h-10 w-10 text-primary" />,
        title: t('peerTitle'),
        description: t('peerDescription'),
        isInteractive: true,
        dialog: {
            title: t('peerDialogTitle'),
            description: t('peerDialogDescription'),
        }
      },
    ];

    return (
        <section ref={ref} style={style} className="bg-background py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-headline tracking-tight">{t('title')}</h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
                {t('description')}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => {
                if (feature.isInteractive) {
                    return (
                        <AlertDialog key={feature.id}>
                            <AlertDialogTrigger asChild>
                                <div className="text-center p-6 bg-card rounded-lg border border-transparent shadow-md hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                                <div className="flex justify-center mb-4">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold font-headline mb-2">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.description}</p>
                                </div>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>{feature.dialog.title}</AlertDialogTitle>
                                <AlertDialogDescription>
                                    {feature.dialog.description}
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogAction>OK</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    )
                }
                return (
                    <div key={feature.id} className="text-center p-6 bg-card rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                        <div className="flex justify-center mb-4">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold font-headline mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                );
              })}
            </div>
          </div>
        </section>
    )
}
