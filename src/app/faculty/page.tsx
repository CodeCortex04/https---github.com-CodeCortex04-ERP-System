import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, ClipboardList, FileSignature, TrendingUp, Clock } from 'lucide-react';
import Link from 'next/link';

const features = [
    { title: "Class Scheduling", icon: <CalendarDays className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Attendance Management", icon: <ClipboardList className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Result Entry", icon: <FileSignature className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Student Progress", icon: <TrendingUp className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Teaching Hours", icon: <Clock className="h-8 w-8 text-primary" />, href: "#" },
];

export default function FacultyDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Faculty Dashboard</h2>
      <p className="text-muted-foreground">Teaching and student guidance management.</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.title}>
            <Card className="flex h-full flex-col justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <div className="p-3 bg-primary/10 rounded-lg">
                  {feature.icon}
                </div>
                <CardTitle className="text-lg font-medium">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Access {feature.title.toLowerCase()} tools.</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
