import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const child = {
  name: 'Alex Johnson',
  grade: '10th Grade',
  attendance: '95%',
};

const recentGrades = [
    { course: 'Calculus II', grade: 'A', date: '2024-10-18' },
    { course: 'World History', grade: 'B+', date: '2024-10-15' },
]

export default function ParentDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Child&apos;s Dashboard</h2>
      <Card>
        <CardHeader>
          <CardTitle>{child.name}</CardTitle>
          <CardDescription>{child.grade}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <p>Overall Attendance: <Badge>{child.attendance}</Badge></p>
          </div>
        </CardContent>
      </Card>
      <Card>
          <CardHeader>
              <CardTitle>Recent Grades</CardTitle>
          </CardHeader>
          <CardContent>
              <ul className="space-y-2">
                  {recentGrades.map(g => (
                      <li key={g.course} className="flex justify-between items-center text-sm">
                          <span>{g.course}</span>
                          <Badge variant={g.grade.startsWith('A') ? 'default' : 'secondary'}>{g.grade}</Badge>
                      </li>
                  ))}
              </ul>
          </CardContent>
      </Card>
    </div>
  );
}
