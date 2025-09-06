import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";
import { GraduationCap, BarChart2, BookCheck, Clock } from "lucide-react";

const stats = [
  { title: "Overall GPA", value: "3.8", icon: <GraduationCap className="h-6 w-6 text-accent" /> },
  { title: "Attendance", value: "95%", icon: <BarChart2 className="h-6 w-6 text-accent" /> },
  { title: "Courses Enrolled", value: "5", icon: <BookCheck className="h-6 w-6 text-accent" /> },
  { title: "Upcoming Deadline", value: "2 Days", icon: <Clock className="h-6 w-6 text-accent" /> },
];

const schedule = [
  { time: "09:00 AM", course: "Intro to AI", location: "Hall A" },
  { time: "11:00 AM", course: "Data Structures", location: "Lab 3" },
  { time: "02:00 PM", course: "Web Development", location: "Hall B" },
];

const assignments = [
  { title: "AI Project Proposal", course: "Intro to AI", due: "Oct 28" },
  { title: "API Integration Task", course: "Web Development", due: "Nov 2" },
];

export default function StudentDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <GlassCard key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-primary/80">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
            </CardContent>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-primary">Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {schedule.map((item) => (
                <li key={item.time} className="flex items-center space-x-4 rounded-lg bg-background/50 p-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-primary font-bold">
                    {item.time.split(' ')[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-primary">{item.course}</p>
                    <p className="text-sm text-muted-foreground">{item.location}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </GlassCard>
        <GlassCard>
          <CardHeader>
            <CardTitle className="font-headline text-primary">Upcoming Assignments</CardTitle>
          </CardHeader>
          <CardContent>
             <ul className="space-y-4">
              {assignments.map((item) => (
                <li key={item.title} className="flex items-center space-x-4">
                   <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white">
                      <BookCheck className="h-5 w-5" />
                   </div>
                  <div>
                    <p className="font-semibold text-primary">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.course} - Due: {item.due}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </GlassCard>
      </div>
    </div>
  );
}
