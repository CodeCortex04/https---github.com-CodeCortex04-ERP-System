
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const schedule = [
  { time: '09:00 - 10:00', subject: 'Data Structures', class: 'CS 2nd Year', room: 'A-101', type: 'Lecture' },
  { time: '10:00 - 11:00', subject: 'Algorithms', class: 'CS 3rd Year', room: 'A-102', type: 'Lecture' },
  { time: '11:00 - 12:00', subject: 'Project Mentoring', class: 'CS 4th Year', room: 'Project Lab', type: 'Mentoring' },
  { time: '14:00 - 16:00', subject: 'Data Structures Lab', class: 'CS 2nd Year', room: 'CS Lab 1', type: 'Practical' },
];

export default function SchedulePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Teaching Schedule</CardTitle>
        <CardDescription>Your class schedule for the current day.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Room/Venue</TableHead>
              <TableHead>Type</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schedule.map((item) => (
              <TableRow key={item.time}>
                <TableCell className="font-medium">{item.time}</TableCell>
                <TableCell>{item.subject}</TableCell>
                <TableCell>{item.class}</TableCell>
                <TableCell>{item.room}</TableCell>
                <TableCell>
                  <Badge variant={item.type === 'Lecture' ? 'default' : 'secondary'}>{item.type}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
