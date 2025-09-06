
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

const exams = [
  { id: 'EXM001', name: 'Mid Term Examination (Semester 1)', date: '2024-09-15', status: 'Registered' },
  { id: 'EXM002', name: 'Final Examination (Semester 1)', date: '2024-12-10', status: 'Open' },
  { id: 'EXM003', name: 'Mid Term Examination (Semester 2)', date: '2025-02-20', status: 'Upcoming' },
];

export default function ExamFormsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Exam Registration</CardTitle>
        <CardDescription>View and register for upcoming examinations.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Exam Name</TableHead>
              <TableHead>Registration Deadline</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {exams.map((exam) => (
              <TableRow key={exam.id}>
                <TableCell className="font-medium">{exam.name}</TableCell>
                <TableCell>{exam.date}</TableCell>
                <TableCell>
                  <Badge variant={
                    exam.status === 'Registered' ? 'default' :
                    exam.status === 'Open' ? 'secondary' : 'outline'
                  }>{exam.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  {exam.status === 'Open' && <Button>Register Now</Button>}
                  {exam.status === 'Registered' && 
                    <Button variant="ghost" disabled className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Registered
                    </Button>
                  }
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
