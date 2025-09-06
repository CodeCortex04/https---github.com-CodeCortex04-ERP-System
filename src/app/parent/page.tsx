import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";
import { BarChart2, CalendarCheck, Wallet, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis } from "recharts"

const chartData = [
  { month: "Jan", grade: 85 }, { month: "Feb", grade: 88 }, { month: "Mar", grade: 92 },
  { month: "Apr", grade: 90 }, { month: "May", grade: 95 }, { month: "Jun", grade: 91 },
];

const chartConfig = {
  grade: { label: "Grade (%)", color: "hsl(var(--primary))" },
};

const announcements = [
    { from: "Mr. Smith (Math)", message: "Parent-teacher meetings are scheduled for next week." },
    { from: "Admin Office", message: "Term fee payment is due by the 30th." },
]

export default function ParentDashboard() {
  return (
    <div className="space-y-8">
      <GlassCard>
        <div className="flex flex-col md:flex-row items-center gap-6 p-6">
          <Avatar className="h-24 w-24 border-4 border-white/50">
            <AvatarImage data-ai-hint="student" src="https://picsum.photos/200" alt="Student avatar" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-3xl font-bold text-primary font-headline">John Doe</h2>
            <p className="text-primary/70">Grade 10, Section B</p>
          </div>
          <div className="ml-auto grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">95%</p>
              <p className="text-sm text-muted-foreground">Attendance</p>
            </div>
             <div>
              <p className="text-2xl font-bold text-primary">A+</p>
              <p className="text-sm text-muted-foreground">Avg. Grade</p>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-primary">Academic Performance</CardTitle>
            <CardDescription>Monthly grade percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                 <XAxis dataKey="month" tickLine={false} axisLine={false} />
                 <YAxis tickLine={false} axisLine={false} />
                 <ChartTooltip content={<ChartTooltipContent />} />
                 <Bar dataKey="grade" fill="var(--color-grade)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </GlassCard>
        <GlassCard>
          <CardHeader>
            <CardTitle className="font-headline text-primary">Communication Hub</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {announcements.map(item => (
                <div key={item.from} className="p-3 rounded-lg bg-background/50">
                    <p className="font-semibold text-sm text-primary">{item.from}</p>
                    <p className="text-sm text-muted-foreground">{item.message}</p>
                </div>
             ))}
             <Button className="w-full">View All Messages</Button>
          </CardContent>
        </GlassCard>
      </div>
    </div>
  );
}
