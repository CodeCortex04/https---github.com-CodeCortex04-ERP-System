
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { BedDouble, Users } from "lucide-react";

const hostels = [
  { name: 'Block A (Boys)', occupancy: 180, total: 200 },
  { name: 'Block B (Boys)', occupancy: 195, total: 200 },
  { name: 'Block C (Girls)', occupancy: 150, total: 200 },
  { name: 'Block D (Girls)', occupancy: 175, total: 200 },
];

export default function HostelManagementPage() {
  return (
    <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
                    <BedDouble className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">400</div>
                    <p className="text-xs text-muted-foreground">Across all hostel blocks</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">700</div>
                    <p className="text-xs text-muted-foreground">Current hostel residents</p>
                </CardContent>
            </Card>
        </div>
        <Card>
        <CardHeader>
            <CardTitle>Hostel Occupancy</CardTitle>
            <CardDescription>Overview of room occupancy in each hostel block.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Hostel Block</TableHead>
                <TableHead>Occupancy</TableHead>
                <TableHead className="w-[200px]">Percentage</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {hostels.map((hostel) => {
                    const percentage = Math.round((hostel.occupancy / hostel.total) * 100);
                    return(
                    <TableRow key={hostel.name}>
                        <TableCell className="font-medium">{hostel.name}</TableCell>
                        <TableCell>{hostel.occupancy} / {hostel.total}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <Progress value={percentage} className="h-2" />
                                <span>{percentage}%</span>
                            </div>
                        </TableCell>
                    </TableRow>
                )})}
            </TableBody>
            </Table>
        </CardContent>
        </Card>
    </div>
  );
}
