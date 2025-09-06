
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Save } from "lucide-react";

const students = [
  { id: 'S001', name: 'Alex Johnson', marks: '85' },
  { id: 'S004', name: 'Patricia Brown', marks: '92' },
  { id: 'S005', name: 'Michael Miller', marks: '78' },
  { id: 'S006', name: 'Linda Davis', marks: '' },
];

export default function ResultsPage() {
  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
            <CardTitle>Result Entry</CardTitle>
            <CardDescription>Select an exam and enter student marks.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                <div className="grid gap-2 w-full sm:w-1/2">
                    <label htmlFor="exam-select">Exam</label>
                    <Select>
                        <SelectTrigger id="exam-select">
                            <SelectValue placeholder="Select an exam" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="mid1-cs2">Mid Term 1 - CS 2nd Year</SelectItem>
                            <SelectItem value="mid1-cs3">Mid Term 1 - CS 3rd Year</SelectItem>
                            <SelectItem value="final-cs2">Final Exam - CS 2nd Year</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Button variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload CSV
                </Button>
            </div>
        </CardContent>
      </Card>
    
      <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Mid Term 1 - CS 2nd Year</CardTitle>
                    <CardDescription>Enter marks out of 100.</CardDescription>
                </div>
                <Button>
                    <Save className="h-4 w-4 mr-2" />
                    Save Results
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[150px]">Student ID</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead className="text-right w-[150px]">Marks</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {students.map((student) => (
                <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell className="text-right">
                        <Input type="number" defaultValue={student.marks} className="text-right" max={100} min={0} />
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
