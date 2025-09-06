import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";
import { BookOpen, Users, Percent, Clock } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const stats = [
  { title: "Active Classes", value: "4", icon: <BookOpen className="h-6 w-6 text-accent" /> },
  { title: "Total Students", value: "112", icon: <Users className="h-6 w-6 text-accent" /> },
  { title: "Avg. Attendance", value: "92%", icon: <Percent className="h-6 w-6 text-accent" /> },
  { title: "Next Class", value: "10:00 AM", icon: <Clock className="h-6 w-6 text-accent" /> },
];

const classes = [
  { id: "CS101", name: "Intro to Computer Science", time: "Mon 10:00 AM", students: 35 },
  { id: "MA203", name: "Calculus II", time: "Tue 01:00 PM", students: 28 },
  { id: "PHY201", name: "Modern Physics", time: "Wed 11:00 AM", students: 22 },
  { id: "CH101", name: "General Chemistry", time: "Fri 09:00 AM", students: 27 },
];

export default function FacultyDashboard() {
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard>
          <CardHeader>
            <CardTitle className="text-primary font-headline">Upcoming Classes</CardTitle>
            <CardDescription>Your teaching schedule for the week.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Students</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classes.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell>
                      <div className="font-medium">{c.id}</div>
                      <div className="text-sm text-muted-foreground">{c.name}</div>
                    </TableCell>
                    <TableCell>{c.time}</TableCell>
                    <TableCell className="text-center">{c.students}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </GlassCard>
        <GlassCard>
           <CardHeader>
            <CardTitle className="text-primary font-headline">Student Performance</CardTitle>
            <CardDescription>Quick overview of student progress.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                      <span>John Doe</span>
                      <span>95%</span>
                  </div>
                  <Progress value={95} />
              </div>
              <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                      <span>Jane Smith</span>
                      <span>82%</span>
                  </div>
                  <Progress value={82} />
              </div>
              <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                      <span>Sam Wilson</span>
                      <span>76%</span>
                  </div>
                  <Progress value={76} />
              </div>
          </CardContent>
        </GlassCard>
      </div>
    </div>
  );
}
