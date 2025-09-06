import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const hostelStats = [
  { title: 'Total Residents', value: '215 / 250', description: 'Occupancy Rate' },
  { title: 'Open Maintenance Req.', value: '5', description: 'High Priority: 2' },
  { title: 'Leave Requests', value: '8', description: 'Pending approval' },
];

const recentComplaints = [
    { id: 1, issue: "Wi-Fi not working in Block C", status: "Open" },
    { id: 2, issue: "Water leakage in Room 204", status: "In Progress" },
]

export default function WardenDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Hostel Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {hostelStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader>
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Recent Complaints</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Issue</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentComplaints.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>{c.issue}</TableCell>
                  <TableCell>{c.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
