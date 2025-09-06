
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, LabelList } from "recharts";

const performanceData = [
  { student: 'Rohan Sharma', internal: 85, final: 78, attendance: 92 },
  { student: 'Sunita Gupta', internal: 92, final: 88, attendance: 95 },
  { student: 'Vijay Kumar', internal: 78, final: 81, attendance: 85 },
  { student: 'Anita Desai', internal: 88, final: 90, attendance: 98 },
];

const chartConfig = {
  internal: {
    label: "Internal Marks",
    color: "hsl(var(--chart-1))",
  },
  final: {
    label: "Final Marks",
    color: "hsl(var(--chart-2))",
  },
   attendance: {
    label: "Attendance %",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

export default function StudentProgressPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
            <CardTitle>Student Progress</CardTitle>
            <CardDescription>Track the academic progress of students in your classes.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                <div className="grid gap-2 w-full sm:w-1/2">
                    <label htmlFor="class-select">Class</label>
                    <Select>
                        <SelectTrigger id="class-select">
                            <SelectValue placeholder="Select a class to view progress" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="cs2">Data Structures - CS 2nd Year</SelectItem>
                            <SelectItem value="cs3">Algorithms - CS 3rd Year</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Button>
                    Load Progress
                </Button>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Class Performance: Data Structures</CardTitle>
            <CardDescription>An overview of student performance in internal and final exams.</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
                <BarChart
                    accessibilityLayer
                    data={performanceData}
                    layout="vertical"
                    margin={{ left: 10 }}
                >
                    <CartesianGrid horizontal={false} />
                    <YAxis
                        dataKey="student"
                        type="category"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        className="capitalize"
                    />
                    <XAxis dataKey="marks" type="number" hide />
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="line" />}
                    />
                    <Bar dataKey="internal" fill="var(--color-internal)" radius={4}>
                         <LabelList dataKey="internal" position="right" offset={8} className="fill-foreground" fontSize={12} />
                    </Bar>
                    <Bar dataKey="final" fill="var(--color-final)" radius={4}>
                        <LabelList dataKey="final" position="right" offset={8} className="fill-foreground" fontSize={12} />
                    </Bar>
                </BarChart>
            </ChartContainer>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
            <CardTitle>Detailed Report</CardTitle>
            <CardDescription>Individual student marks and attendance.</CardDescription>
        </CardHeader>
        <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Internal Marks (100)</TableHead>
                        <TableHead>Final Marks (100)</TableHead>
                        <TableHead>Attendance</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {performanceData.map(student => (
                        <TableRow key={student.student}>
                            <TableCell className="font-medium">{student.student}</TableCell>
                            <TableCell>{student.internal}</TableCell>
                            <TableCell>{student.final}</TableCell>
                            <TableCell>{student.attendance}%</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
