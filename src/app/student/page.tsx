
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, CheckCircle2, Wallet, ClipboardEdit, FileUp, Percent, Bell, UserCog, Mail, UserCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const stats = [
  { title: 'Overall Attendance', value: '92%', icon: <Percent className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Upcoming Assignments', value: '3', icon: <ClipboardEdit className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Fees Due', value: '₹25,000', icon: <Wallet className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Notifications', value: '5', icon: <Bell className="h-6 w-6 text-muted-foreground" /> },
];

const features = [
    { title: "Academic Calendar", icon: <Calendar className="h-8 w-8 text-primary" />, href: "/student/calendar" },
    { title: "Attendance Tracking", icon: <CheckCircle2 className="h-8 w-8 text-primary" />, href: "/student/attendance" },
    { title: "Fee Payment", icon: <Wallet className="h-8 w-8 text-primary" />, href: "/student/fees" },
    { title: "Exam Forms", icon: <ClipboardEdit className="h-8 w-8 text-primary" />, href: "/student/exams" },
    { title: "Document Submission", icon: <FileUp className="h-8 w-8 text-primary" />, href: "/student/documents" },
];

const user = {
    name: 'Rohan Sharma',
    email: 'rohan.s@codecortex.edu',
    avatar: '',
    role: 'Student',
    studentId: 'C2024-123'
};

export default function StudentDashboardPage() {
  return (
    <div className="space-y-8">
        <div className="flex justify-between items-start">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Welcome, {user.name.split(' ')[0]}!</h2>
                <p className="text-muted-foreground">Here's your academic and hostel information.</p>
            </div>
            <Card className="w-full max-w-sm">
                <CardContent className="p-4 flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                    <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>
                        <UserCircle2 className="h-16 w-16 text-muted-foreground" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                    <p className="text-lg font-semibold">{user.name}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                        <UserCog className="h-4 w-4 mr-2" />
                        <span>{user.role} (ID: {user.studentId})</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                        <Mail className="h-4 w-4 mr-2" />
                        <span>{user.email}</span>
                    </div>
                    </div>
                </CardContent>
            </Card>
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
