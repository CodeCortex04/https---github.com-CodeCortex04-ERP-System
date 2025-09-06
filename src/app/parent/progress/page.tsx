
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const grades = [
  { subject: 'Data Structures', grade: 'A', marks: '85/100', faculty: 'Dr. Evelyn Reed' },
  { subject: 'Algorithms', grade: 'A-', marks: '92/100', faculty: 'Dr. Evelyn Reed' },
  { subject: 'Database Systems', grade: 'B+', marks: '78/100', faculty: 'Dr. Michael Chen' },
  { subject: 'Operating Systems', grade: 'A', marks: '88/100', faculty: 'Dr. Sarah Davis' },
];

export default function AcademicProgressPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Alex's Academic Progress</CardTitle>
        <CardDescription>An overview of recent exam results and grades.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Subject</TableHead>
              <TableHead>Faculty</TableHead>
              <TableHead>Marks</TableHead>
              <TableHead>Grade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {grades.map((item) => (
              <TableRow key={item.subject}>
                <TableCell className="font-medium">{item.subject}</TableCell>
                <TableCell>{item.faculty}</TableCell>
                <TableCell>{item.marks}</TableCell>
                <TableCell className="font-bold">{item.grade}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
