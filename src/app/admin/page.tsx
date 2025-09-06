import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookUser, CircleDollarSign, FileCheck, BarChartBig, FileText } from 'lucide-react';
import Link from 'next/link';

const stats = [
  { title: 'Total Students', value: '1,250', icon: <Users className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Total Faculty', value: '75', icon: <BookUser className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Revenue (This Month)', value: '$54,300', icon: <CircleDollarSign className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Documents to Verify', value: '15', icon: <FileCheck className="h-6 w-6 text-muted-foreground" /> },
];

const features = [
  { title: 'Faculty & Student Management', icon: <Users className="h-8 w-8 text-primary" />, href: '#' },
  { title: 'Fee Collection Overview', icon: <CircleDollarSign className="h-8 w-8 text-primary" />, href: '#' },
  { title: 'Results & Analytics', icon: <BarChartBig className="h-8 w-8 text-primary" />, href: '#' },
  { title: 'Document Verification', icon: <FileCheck className="h-8 w-8 text-primary" />, href: '#' },
  { title: 'System Reports', icon: <FileText className="h-8 w-8 text-primary" />, href: '#' },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
        <p className="text-muted-foreground">Complete system management and oversight.</p>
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
                  <p className="text-sm text-muted-foreground">Manage {feature.title.toLowerCase()}.</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
