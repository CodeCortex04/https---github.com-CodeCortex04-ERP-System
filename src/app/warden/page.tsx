import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, CircleDollarSign, BadgeCheck, Users, AreaChart } from 'lucide-react';
import Link from 'next/link';

const features = [
    { title: "Hostel Management", icon: <Home className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Fee Collection", icon: <CircleDollarSign className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Gate Pass Approvals", icon: <BadgeCheck className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Student Information", icon: <Users className="h-8 w-8 text-primary" />, href: "#" },
    { title: "Occupancy Reports", icon: <AreaChart className="h-8 w-8 text-primary" />, href: "#" },
];

export default function WardenDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Warden Dashboard</h2>
      <p className="text-muted-foreground">Hostel management and student welfare.</p>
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
  );
}
