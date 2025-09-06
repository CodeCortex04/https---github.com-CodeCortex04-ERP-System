
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

const hoursData = [
  { course: 'Data Structures (Lecture)', code: 'CS201', assigned: 60, conducted: 45 },
  { course: 'Data Structures (Lab)', code: 'CS201L', assigned: 30, conducted: 22 },
  { course: 'Algorithms (Lecture)', code: 'CS301', assigned: 60, conducted: 51 },
  { course: 'Project Mentoring', code: 'CS401P', assigned: 15, conducted: 15 },
];

export default function TeachingHoursPage() {
    const totalAssigned = hoursData.reduce((sum, s) => sum + s.assigned, 0);
    const totalConducted = hoursData.reduce((sum, s) => sum + s.conducted, 0);
    const overallPercentage = Math.round((totalConducted / totalAssigned) * 100);

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Teaching Hours Summary</CardTitle>
                <CardDescription>Overview of your teaching workload for the current semester.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-4">
                <div className="flex flex-col space-y-1 rounded-md border p-4">
                    <p className="text-sm font-medium text-muted-foreground">Total Assigned Hours</p>
                    <p className="text-2xl font-bold">{totalAssigned}</p>
                </div>
                <div className="flex flex-col space-y-1 rounded-md border p-4">
                    <p className="text-sm font-medium text-muted-foreground">Total Conducted Hours</p>
                    <p className="text-2xl font-bold">{totalConducted}</p>
                </div>
                <div className="flex flex-col space-y-1 rounded-md border p-4">
                    <p className="text-sm font-medium text-muted-foreground">Overall Completion</p>
                    <p className="text-2xl font-bold">{overallPercentage}%</p>
                </div>
            </CardContent>
        </Card>
        <Card>
        <CardHeader>
            <CardTitle>Course-wise Breakdown</CardTitle>
            <CardDescription>Detailed view of hours conducted for each course.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Course Name</TableHead>
                <TableHead>Course Code</TableHead>
                <TableHead>Hours</TableHead>
                <TableHead className="w-[250px]">Completion</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {hoursData.map((course) => {
                    const percentage = Math.round((course.conducted / course.assigned) * 100);
                    return(
                    <TableRow key={course.code}>
                        <TableCell className="font-medium">{course.course}</TableCell>
                        <TableCell>{course.code}</TableCell>
                        <TableCell>{course.conducted} / {course.assigned}</TableCell>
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
