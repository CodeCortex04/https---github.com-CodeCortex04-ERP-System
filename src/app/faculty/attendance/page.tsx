
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save } from "lucide-react";

const students = [
  { id: 'S001', name: 'Alex Johnson', present: true },
  { id: 'S004', name: 'Patricia Brown', present: false },
  { id: 'S005', name: 'Michael Miller', present: true },
  { id: 'S006', name: 'Linda Davis', present: true },
];

export default function AttendancePage() {
  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
            <CardTitle>Mark Attendance</CardTitle>
            <CardDescription>Select a class and mark student attendance.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                <div className="grid gap-2 w-full sm:w-1/2">
                    <label htmlFor="class-select">Class</label>
                    <Select>
                        <SelectTrigger id="class-select">
                            <SelectValue placeholder="Select a class" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="cs2">Data Structures - CS 2nd Year</SelectItem>
                            <SelectItem value="cs3">Algorithms - CS 3rd Year</SelectItem>
                            <SelectItem value="cs2-lab">Data Structures Lab - CS 2nd Year</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Button>
                    Load Roster
                </Button>
            </div>
        </CardContent>
      </Card>
    
      <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>CS 2nd Year - Data Structures</CardTitle>
                    <CardDescription>Total Students: {students.length}</CardDescription>
                </div>
                <Button>
                    <Save className="h-4 w-4 mr-2" />
                    Save Attendance
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[100px]">Student ID</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead className="text-center w-[100px]">Present</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {students.map((student) => (
                <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell className="text-center">
                    <Checkbox defaultChecked={student.present} />
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
