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


const features = [
  {
    id: 'face-expression',
    icon: <Smile className="h-10 w-10 text-primary" />,
    title: 'Face Expression Detection',
    description: 'Identifies student emotions (happy, sad, stressed) using computer vision.',
    isInteractive: true,
    dialog: {
        title: "Feature Not Ready",
        description: "Currently not ready we are working on it, sorry!",
    }
  },
  {
    id: 'audio-analysis',
    icon: <Voicemail className="h-10 w-10 text-primary" />,
    title: 'Audio Emotion Analysis',
    description: 'Detects stress or anxiety from voice tone during interactions.',
    isInteractive: true,
    dialog: {
        title: "Feature Not Ready",
        description: "Currently not ready we are working on it, sorry!",
    }
  },
  {
    id: 'audio-chat',
    icon: <Ear className="h-10 w-10 text-primary" />,
    title: 'Audio Chat Support',
    description: 'Enables natural, voice-based conversations for better accessibility and comfort.',
    isInteractive: true,
    dialog: {
        title: "Feature Not Ready",
        description: "Currently not ready we are working on it, sorry!",
    }
  },
  {
    id: 'human-experience',
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Human Experience',
    description: 'Students can register to become peer supporters and provide a listening ear to fellow students.',
    isInteractive: true,
    dialog: {
        title: "No Peers Available",
        description: "currently no peer",
    }
  },
];


export default function FeaturesSection() {

    return (
        <section className="bg-background py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-headline tracking-tight">An Empathetic, AI-Powered Companion</h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
                Our innovative features are designed to provide a supportive and understanding experience.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => {
                if (feature.isInteractive) {
                    return (
                        <AlertDialog key={feature.id}>
                            <AlertDialogTrigger asChild>
                                <div className="text-center p-6 bg-card rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer">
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
