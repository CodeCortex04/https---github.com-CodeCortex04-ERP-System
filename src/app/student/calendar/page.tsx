
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";

const events = [
  { date: new Date(2024, 5, 18), title: "Mid Term Exams Start" },
  { date: new Date(2024, 5, 25), title: "Mid Term Exams End" },
  { date: new Date(2024, 6, 4), title: "Tech Fest 'Innovate 24'" },
];

export default function AcademicCalendarPage() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Academic Calendar</CardTitle>
                <CardDescription>Important dates and events for the academic year.</CardDescription>
            </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={new Date()}
              className="rounded-md border"
            />
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {events.map(event => (
                <li key={event.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 text-center bg-primary/10 text-primary font-semibold p-2 rounded-md">
                        <p className="text-xs">{event.date.toLocaleString('default', { month: 'short' })}</p>
                        <p className="text-lg">{event.date.getDate()}</p>
                    </div>
                    <div>
                        <p className="font-medium">{event.title}</p>
                        <p className="text-sm text-muted-foreground">{event.date.toLocaleDateString()}</p>
                    </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
