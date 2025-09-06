import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const courseProgress = [
  { name: 'Introduction to Computer Science', progress: 80 },
  { name: 'Data Structures & Algorithms', progress: 65 },
  { name: 'Calculus II', progress: 92 },
];

const upcomingAssignments = [
    { title: 'AI Project Phase 1', dueDate: '2024-10-25', course: 'Artificial Intelligence' },
    { title: 'History Essay', dueDate: '2024-10-28', course: 'World History' },
]

export default function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Course Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {courseProgress.map((course) => (
              <div key={course.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">{course.name}</span>
                  <span className="text-sm text-muted-foreground">{course.progress}%</span>
                </div>
                <Progress value={course.progress} />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Assignments</CardTitle>
            <CardDescription>Don&apos;t miss your deadlines!</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
                {upcomingAssignments.map((assign) => (
                    <li key={assign.title} className="text-sm">
                        <p className="font-semibold">{assign.title}</p>
                        <p className="text-xs text-muted-foreground">{assign.course} - Due: {assign.dueDate}</p>
                    </li>
                ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
