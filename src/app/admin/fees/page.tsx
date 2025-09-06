
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, CircleDollarSign, Users, Receipt, PlusCircle } from "lucide-react";
import Link from "next/link";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

const chartData = [
  { month: "January", collected: 1860000, pending: 800000 },
  { month: "February", collected: 3050000, pending: 500000 },
  { month: "March", collected: 2370000, pending: 1200000 },
  { month: "April", collected: 730000, pending: 1900000 },
  { month: "May", collected: 2090000, pending: 1300000 },
  { month: "June", collected: 2140000, pending: 1100000 },
]

const chartConfig = {
  collected: {
    label: "Collected",
    color: "hsl(var(--chart-1))",
  },
  pending: {
    label: "Pending",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

const recentTransactions = [
  { id: 'TXN001', studentName: 'Rohan Sharma', amount: '₹50,000', status: 'Paid', date: '2023-05-15' },
  { id: 'TXN002', studentName: 'Priya Patel', amount: '₹25,000', status: 'Pending', date: '2023-05-14' },
  { id: 'TXN003', studentName: 'Amit Singh', amount: '₹50,000', status: 'Paid', date: '2023-05-12' },
  { id: 'TXN004', studentName: 'Sunita Gupta', amount: '₹15,000', status: 'Overdue', date: '2023-05-10' },
];

const feeStructure = [
    { year: '1st Year', tuition: '₹1,50,000', hostel: '₹80,000', other: '₹15,000', total: '₹2,45,000' },
    { year: '2nd Year', tuition: '₹1,50,000', hostel: '₹80,000', other: '₹12,000', total: '₹2,42,000' },
    { year: '3rd Year', tuition: '₹1,50,000', hostel: '₹80,000', other: '₹12,000', total: '₹2,42,000' },
    { year: '4th Year', tuition: '₹1,50,000', hostel: '₹80,000', other: '₹10,000', total: '₹2,40,000' },
];

export default function FeesPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹1,22,30,000</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pending</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹68,00,000</div>
            <p className="text-xs text-muted-foreground">+18.3% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid Invoices</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+1,234</div>
            <p className="text-xs text-muted-foreground">+19% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Fee Collection Overview (in Lakhs)</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent 
                    formatter={(value) => `₹${(Number(value) / 100000).toFixed(1)}L`} 
                    indicator="dot" />}
                />
                <Bar dataKey="collected" fill="var(--color-collected)" radius={4} />
                <Bar dataKey="pending" fill="var(--color-pending)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="col-span-4 lg:col-span-3">
          <CardHeader className="flex flex-row items-center">
             <div className="grid gap-2">
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  Review the latest fee payments.
                </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="#">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map(tx => (
                <TableRow key={tx.id}>
                  <TableCell>
                    <div className="font-medium">{tx.studentName}</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      {tx.date}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={tx.status === 'Paid' ? 'default' : tx.status === 'Pending' ? 'secondary' : 'destructive'}
                      className="text-xs"
                    >
                      {tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{tx.amount}</TableCell>
                </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Fee Structure</CardTitle>
                <CardDescription>Annual fee structure by academic year.</CardDescription>
            </div>
            <Button size="sm">
                <PlusCircle className="h-4 w-4 mr-2"/>
                Modify Structure
            </Button>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Academic Year</TableHead>
                        <TableHead>Tuition Fee</TableHead>
                        <TableHead>Hostel Fee</TableHead>
                        <TableHead>Other Charges</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {feeStructure.map(item => (
                        <TableRow key={item.year}>
                            <TableCell className="font-medium">{item.year}</TableCell>
                            <TableCell>{item.tuition}</TableCell>
                            <TableCell>{item.hostel}</TableCell>
                            <TableCell>{item.other}</TableCell>
                            <TableCell className="text-right font-bold">{item.total}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
       </Card>
    </div>
  )
}
