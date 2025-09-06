import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, CheckCircle2, Wallet, ClipboardEdit, FileUp, Percent, Bell } from 'lucide-react';
import Link from 'next/link';

const stats = [
  { title: 'Overall Attendance', value: '92%', icon: <Percent className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Upcoming Assignments', value: '3', icon: <ClipboardEdit className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Fees Due', value: '$250', icon: <Wallet className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Notifications', value: '5', icon: <Bell className="h-6 w-6 text-muted-foreground" /> },
];

const features = [
    { title: "Academic Calendar", icon: <Calendar className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Attendance Tracking", icon: <CheckCircle2 className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Fee Payment", icon: <Wallet className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Exam Forms", icon: <ClipboardEdit className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Document Submission", icon: <FileUp className="h-8 w-8 text-primary" />, href: "#" },
];

export default function StudentDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Student Dashboard</h2>
        <p className="text-muted-foreground">Academic progress and hostel management.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h3 className="text-2xl font-bold tracking-tight mb-4">Quick Access</h3>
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
                  <p className="text-sm text-muted-foreground">View and manage your {feature.title.toLowerCase()}.</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
