
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, LabelList, Pie, PieChart, Cell } from "recharts";

const attendanceData = [
  { subject: "Data Structures", percentage: 92, attended: 28, total: 32 },
  { subject: "Algorithms", percentage: 85, attended: 30, total: 35 },
  { subject: "Database Systems", percentage: 88, attended: 25, total: 30 },
  { subject: "Operating Systems", percentage: 91, attended: 29, total: 31 },
];

const chartConfig = {
  percentage: {
    label: "Attendance %",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

const overallAttendance = [
  { status: "present", value: 112, fill: "hsl(var(--chart-1))" },
  { status: "absent", value: 16, fill: "hsl(var(--chart-2))" },
]

const overallChartConfig = {
    present: { label: "Present" },
    absent: { label: "Absent" },
} satisfies ChartConfig

export default function AttendanceMonitoringPage() {
    const overallPercentage = Math.round((overallAttendance[0].value / (overallAttendance[0].value + overallAttendance[1].value)) * 100);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Rohan's Attendance</CardTitle>
          <CardDescription>An overview of subject-wise attendance for the current semester.</CardDescription>
        </CardHeader>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle>Subject-wise Performance</CardTitle>
            </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart
                accessibilityLayer
                data={attendanceData}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <CartesianGrid horizontal={false} />
                <YAxis dataKey="subject" type="category" tickLine={false} axisLine={false} />
                <XAxis type="number" hide />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent 
                    formatter={(value) => `${value}%`} 
                    indicator="dot"
                  />}
                />
                <Bar dataKey="percentage" fill="var(--color-percentage)" radius={5}>
                    <LabelList 
                        dataKey="percentage" 
                        position="right" 
                        offset={8} 
                        className="fill-foreground" 
                        fontSize={12} 
                        formatter={(value: number) => `${value}%`}
                    />
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Overall Attendance</CardTitle>
                <CardDescription>Total classes attended vs. missed.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
                <ChartContainer config={overallChartConfig} className="h-[200px] w-full">
                    <PieChart>
                         <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                         />
                         <Pie
                            data={overallAttendance}
                            dataKey="value"
                            nameKey="status"
                            innerRadius={50}
                            strokeWidth={5}
                         >
                            <LabelList
                                dataKey="value"
                                className="fill-background text-lg font-bold"
                                stroke="none"
                            />
                             {overallAttendance.map((entry) => (
                                <Cell key={`cell-${entry.status}`} fill={entry.fill} />
                             ))}
                         </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
             <div className="p-4 text-center text-lg font-bold">
                {overallPercentage}%
            </div>
        </Card>
      </div>
    </div>
  );
}
