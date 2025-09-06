import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookOpen, Settings, Bell } from 'lucide-react';

const stats = [
  { title: 'Total Users', value: '1,250', icon: <Users className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Active Courses', value: '78', icon: <BookOpen className="h-6 w-6 text-muted-foreground" /> },
  { title: 'Pending Approvals', value: '12', icon: <Bell className="h-6 w-6 text-muted-foreground" /> },
  { title: 'System Alerts', value: '3', icon: <Settings className="h-6 w-6 text-muted-foreground" /> },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Recent activity feed will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
