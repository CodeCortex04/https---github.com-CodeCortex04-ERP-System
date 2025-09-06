import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, CircleDollarSign, BarChartBig, FileCheck, FileText } from 'lucide-react';
import Link from 'next/link';

const features = [
  { title: 'Faculty & Student Management', icon: <Users className="h-8 w-8 text-primary" />, href: '#' },
  { title: 'Fee Collection Overview', icon: <CircleDollarSign className="h-8 w-8 text-primary" />, href: '#' },
  { title: 'Results & Analytics', icon: <BarChartBig className="h-8 w-8 text-primary" />, href: '#' },
  { title: 'Document Verification', icon: <FileCheck className="h-8 w-8 text-primary" />, href: '#' },
  { title: 'System Reports', icon: <FileText className="h-8 w-8 text-primary" />, href: '#' },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
      <p className="text-muted-foreground">Complete system management and oversight.</p>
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
  );
}
