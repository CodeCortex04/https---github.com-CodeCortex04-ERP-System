
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, ClipboardList, FileSignature, TrendingUp, Clock, Users, UserCog, Mail, UserCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const stats = [
  { title: 'Today\'s Classes', value: '4', icon: <CalendarDays className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Total Students', value: '120', icon: <Users className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Attendance Pending', value: '2 Classes', icon: <ClipboardList className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Average Performance', value: '85%', icon: <TrendingUp className="h-6 w-6 text-muted-foreground" /> },
];

const features = [
    { title: "Class Scheduling", icon: <CalendarDays className="h-8 w-8 text-primary" />, href: "/faculty/schedule" },
    { title: "Attendance Management", icon: <ClipboardList className="h-8 w-8 text-primary" />, href: "/faculty/attendance" },
    { title: "Result Entry", icon: <FileSignature className="h-8 w-8 text-primary" />, href: "/faculty/results" },
    { title: "Student Progress", icon: <TrendingUp className="h-8 w-8 text-primary" />, href: "/faculty/progress" },
    { title: "Teaching Hours", icon: <Clock className="h-8 w-8 text-primary" />, href: "/faculty/hours" },
];

const user = {
  name: 'Dr. Anjali Verma',
  email: 'a.verma@codecortex.edu',
  avatar: '',
  role: 'Faculty',
  department: 'Computer Science'
};

export default function FacultyDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Welcome, {user.name.split(' ')[0]}!</h2>
          <p className="text-muted-foreground">Here are your teaching and student guidance tools.</p>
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
                <span>{user.role} ({user.department})</span>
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
                  <p className="text-sm text-muted-foreground">Access {feature.title.toLowerCase()} tools.</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
