
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, Cell } from "recharts";
import { TrendingUp } from "lucide-react";

const attendanceData = [
  { department: "CS", attendance: 92 },
  { department: "ME", attendance: 85 },
  { department: "CE", attendance: 88 },
  { department: "EE", attendance: 91 },
  { department: "Arch", attendance: 82 },
];

const attendanceChartConfig = {
  attendance: {
    label: "Attendance",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

const performanceData = [
    { grade: "A", students: 450 },
    { grade: "B", students: 620 },
    { grade: "C", students: 150 },
    { grade: "D", students: 30 },
];

const performanceChartConfig = {
    students: {
        label: "Students",
    },
    A: { label: "Grade A", color: "hsl(var(--chart-1))" },
    B: { label: "Grade B", color: "hsl(var(--chart-2))" },
    C: { label: "Grade C", color: "hsl(var(--chart-3))" },
    D: { label: "Grade D", color: "hsl(var(--chart-4))" },
} satisfies ChartConfig

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Results & Analytics</CardTitle>
          <CardDescription>An overview of academic performance and engagement.</CardDescription>
        </CardHeader>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Department-wise Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={attendanceChartConfig} className="h-[250px] w-full">
              <BarChart accessibilityLayer data={attendanceData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="department" tickLine={false} tickMargin={10} axisLine={false} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="attendance" fill="var(--color-attendance)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Overall Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ChartContainer config={performanceChartConfig} className="h-[250px] w-full">
              <PieChart>
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Pie data={performanceData} dataKey="students" nameKey="grade" innerRadius={60} strokeWidth={5}>
                    {performanceData.map((entry) => (
                        <Cell key={`cell-${entry.grade}`} fill={`var(--color-${entry.grade})`} />
                    ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

       <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Performance Trends</CardTitle>
              <CardDescription>
                Pass percentage over the last 5 years.
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="ml-auto">
              <TrendingUp className="h-4 w-4" />
              <span className="sr-only">View Trends</span>
            </Button>
          </CardHeader>
          <CardContent>
            {/* Placeholder for a more complex line chart */}
            <div className="h-[300px] w-full flex items-center justify-center bg-secondary rounded-md">
                <p className="text-muted-foreground">Line chart data for performance trends coming soon.</p>
            </div>
          </CardContent>
        </Card>
    </div>
  );
}
