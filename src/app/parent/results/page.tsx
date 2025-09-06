
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const resultsData = {
  "sem1": [
    { subject: 'Introduction to Programming', grade: 'A', marks: '88/100' },
    { subject: 'Physics', grade: 'B+', marks: '76/100' },
    { subject: 'Mathematics I', grade: 'A-', marks: '82/100' },
  ],
  "sem2": [
    { subject: 'Data Structures', grade: 'A', marks: '85/100' },
    { subject: 'Algorithms', grade: 'A-', marks: '92/100' },
    { subject: 'Database Systems', grade: 'B+', marks: '78/100' },
  ]
};

export default function ResultsOverviewPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Results Overview</CardTitle>
            <CardDescription>View Rohan's semester-wise exam results.</CardDescription>
        </div>
        <div className="flex items-center gap-4">
            <Select defaultValue="sem2">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Semester" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="sem1">Semester 1</SelectItem>
                    <SelectItem value="sem2">Semester 2</SelectItem>
                </SelectContent>
            </Select>
            <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Download Report
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Subject</TableHead>
              <TableHead>Marks Obtained</TableHead>
              <TableHead className="text-right">Grade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {resultsData['sem2'].map((item) => (
              <TableRow key={item.subject}>
                <TableCell className="font-medium">{item.subject}</TableCell>
                <TableCell>{item.marks}</TableCell>
                <TableCell className="text-right font-bold">{item.grade}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
