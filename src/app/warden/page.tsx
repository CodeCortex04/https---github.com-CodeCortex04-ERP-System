import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";
import { BedDouble, Users, Bell, Wrench, MoreVertical } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const stats = [
  { title: "Total Residents", value: "240", icon: <Users className="h-6 w-6 text-accent" /> },
  { title: "Rooms Occupied", value: "115 / 120", icon: <BedDouble className="h-6 w-6 text-accent" /> },
  { title: "Pending Requests", value: "3", icon: <Wrench className="h-6 w-6 text-accent" /> },
  { title: "Notifications", value: "5", icon: <Bell className="h-6 w-6 text-accent" /> },
];

const residents = [
  { id: "STD101", name: "Alex Johnson", room: "A-101", status: "Checked-in" },
  { id: "STD123", name: "Maria Garcia", room: "B-204", status: "Checked-in" },
  { id: "STD245", name: "Chen Wei", room: "A-102", status: "On Leave" },
  { id: "STD301", name: "Fatima Ahmed", room: "C-301", status: "Checked-out" },
];

export default function WardenDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <GlassCard key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-primary/80">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
            </CardContent>
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <CardHeader>
          <CardTitle className="text-primary font-headline">Resident Tracking</CardTitle>
          <CardDescription>Overview of all hostel residents.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Room No.</TableHead>
                <TableHead>Status</TableHead>
                 <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {residents.map((res) => (
                <TableRow key={res.id}>
                  <TableCell className="font-medium">{res.id}</TableCell>
                  <TableCell>{res.name}</TableCell>
                  <TableCell>{res.room}</TableCell>
                  <TableCell>
                    <Badge variant={res.status === 'Checked-in' ? 'secondary' : res.status === 'On Leave' ? 'default' : 'destructive'}>
                      {res.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Update Status</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </GlassCard>
    </div>
  );
}
