import { counselors } from '@/lib/counselors';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Phone, CalendarPlus } from 'lucide-react';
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

export default function CounselorConnect() {
  return (
    <div className="mt-12">
      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle>Connect with a Professional</CardTitle>
          <CardDescription>
            Your screening results are a starting point. Speaking with a counselor can provide clarity and support. Here are some professionals you can reach out to.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {counselors.map((counselor) => (
            <Card key={counselor.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold">{counselor.name}</p>
                <p className="text-sm text-muted-foreground">{counselor.specialization}</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button asChild variant="outline" className="flex-1">
                  <a href={`tel:${counselor.phone}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call
                  </a>
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button className="flex-1">
                      <CalendarPlus className="mr-2 h-4 w-4" />
                      Book Appointment
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Online Booking Coming Soon</AlertDialogTitle>
                      <AlertDialogDescription>
                        The ability to book appointments directly through the app is under development. For now, please call the counselor to schedule a session.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogAction>OK</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
