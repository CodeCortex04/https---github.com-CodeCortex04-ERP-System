import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const courses = [
  { id: 'CS101', name: 'Introduction to Computer Science', students: 35 },
  { id: 'DS303', name: 'Data Structures & Algorithms', students: 28 },
  { id: 'AI404', name: 'Artificial Intelligence', students: 22 },
];

const announcements = [
    { id: 1, title: "Mid-term exam schedule", date: "2024-10-15" },
    { id: 2, title: "Project submissions deadline extended", date: "2024-10-20" },
]

export default function FacultyDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>My Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course ID</TableHead>
                  <TableHead>Course Name</TableHead>
                  <TableHead className="text-right">Students</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <TableRow key={course.id}>
                    <TableCell className="font-medium">{course.id}</TableCell>
                    <TableCell>{course.name}</TableCell>
                    <TableCell className="text-right">{course.students}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Announcements</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
                {announcements.map((ann) => (
                    <li key={ann.id} className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">{ann.title}</span> - {ann.date}
                    </li>
                ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
