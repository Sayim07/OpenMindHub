
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {Link} from '@/navigation';
import { ArrowLeft } from 'lucide-react';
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

export default function NewCounselorPage() {
  return (
    <div className="p-6">
       <div className="mb-4">
          <Button variant="ghost" asChild>
            <Link href="/admin/counselors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Counselors
            </Link>
          </Button>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Add New Counselor</CardTitle>
          <CardDescription>
            Fill out the form below to add a new counselor to the directory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="e.g. Dr. Emily Carter" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialization">Specialization</Label>
              <Input id="specialization" placeholder="e.g. Cognitive Behavioral Therapy" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="e.g. +1 (555) 123-4567" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="e.g. e.carter@example.com" />
            </div>

            <div className="flex justify-end">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button>Add Counselor</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Feature Coming Soon</AlertDialogTitle>
                      <AlertDialogDescription>
                        The ability to add new counselors is under development. This feature will be available shortly.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogAction>OK</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
