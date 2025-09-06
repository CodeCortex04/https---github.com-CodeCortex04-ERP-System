
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const attendanceData = [
  { subject: 'Data Structures', attended: 28, total: 32 },
  { subject: 'Algorithms', attended: 30, total: 35 },
  { subject: 'Database Systems', attended: 25, total: 30 },
  { subject: 'Operating Systems', attended: 29, total: 31 },
];

export default function AttendanceTrackingPage() {
  const overallAttended = attendanceData.reduce((sum, s) => sum + s.attended, 0);
  const overallTotal = attendanceData.reduce((sum, s) => sum + s.total, 0);
  const overallPercentage = Math.round((overallAttended / overallTotal) * 100);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance Tracking</CardTitle>
        <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold">{overallPercentage}%</p>
            <p className="text-sm text-muted-foreground">Overall Attendance</p>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {attendanceData.map((subject) => {
            const percentage = Math.round((subject.attended / subject.total) * 100);
            return (
              <div key={subject.subject}>
                <div className="flex justify-between mb-1">
                  <span className="text-base font-medium text-foreground">{subject.subject}</span>
                  <span className="text-sm font-medium text-foreground">{percentage}% ({subject.attended}/{subject.total})</span>
                </div>
                <Progress value={percentage} />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
