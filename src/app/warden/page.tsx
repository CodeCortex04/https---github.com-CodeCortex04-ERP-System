
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, CircleDollarSign, BadgeCheck, Users, AreaChart, BedDouble, UserCog, Mail, UserCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const stats = [
  { title: 'Total Occupancy', value: '85%', icon: <AreaChart className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Rooms Available', value: '32', icon: <BedDouble className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Pending Gate Passes', value: '8', icon: <BadgeCheck className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Fees Collected Today', value: '₹1,20,000', icon: <CircleDollarSign className="h-6 w-6 text-muted-foreground" /> },
];

const features = [
    { title: "Hostel Management", icon: <Home className="h-8 w-8 text-primary" />, href: "/warden/hostels" },
    { title: "Fee Collection", icon: <CircleDollarSign className="h-8 w-8 text-primary" />, href: "/warden/fees" },
    { title: "Gate Pass Approvals", icon: <BadgeCheck className="h-8 w-8 text-primary" />, href: "/warden/gatepass" },
    { title: "Student Information", icon: <Users className="h-8 w-8 text-primary" />, href: "/warden/students" },
    { title: "Occupancy Reports", icon: <AreaChart className="h-8 w-8 text-primary" />, href: "/warden/reports" },
];

const user = {
    name: 'Mr. Rajesh Singh',
    email: 'r.singh@codecortex.edu',
    avatar: '',
    role: 'Warden',
    hostel: 'Block C'
};

export default function WardenDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Welcome, {user.name.split(' ')[0]}!</h2>
                <p className="text-muted-foreground">Here's the latest on hostel management and student welfare.</p>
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
                        <span>{user.role} ({user.hostel})</span>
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
                  <p className="text-sm text-muted-foreground">Oversee {feature.title.toLowerCase()}.</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
