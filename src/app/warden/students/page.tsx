
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const students = [
  { id: 'S001', name: 'Rohan Sharma', room: 'A-101', contact: '+91 98765 43210', guardian: 'Suresh Sharma', guardianContact: '+91 98765 43211' },
  { id: 'S002', name: 'Priya Patel', room: 'C-202', contact: '+91 91234 56789', guardian: 'Dinesh Patel', guardianContact: '+91 91234 56780' },
  { id: 'S003', name: 'Amit Singh', room: 'B-301', contact: '+91 99887 76655', guardian: 'Rajveer Singh', guardianContact: '+91 99887 76650' },
  { id: 'S004', name: 'Sunita Gupta', room: 'D-404', contact: '+91 95555 12345', guardian: 'Rakesh Gupta', guardianContact: '+91 95555 12340' },
];

export default function StudentInformationPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Information</CardTitle>
        <CardDescription>View details of all hostel residents.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search students by name, room, or ID..." className="pl-8" />
            </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Room No.</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Guardian</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.id}</TableCell>
                <TableCell>{student.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{student.room}</Badge>
                </TableCell>
                <TableCell>{student.contact}</TableCell>
                <TableCell>
                    <div>{student.guardian}</div>
                    <div className="text-xs text-muted-foreground">{student.guardianContact}</div>
                </TableCell>
                <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
