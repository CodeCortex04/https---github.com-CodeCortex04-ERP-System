
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const feeHistory = [
  { invoice: 'INV001', date: '2023-07-15', amount: '₹75,000', status: 'Paid' },
  { invoice: 'INV002', date: '2024-01-15', amount: '₹75,000', status: 'Paid' },
  { invoice: 'INV003', date: '2024-03-15', amount: '₹25,000', status: 'Due' },
];

export default function FeePaymentPage() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Fee Payment History</CardTitle>
                    <CardDescription>A record of all your past fee payments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Invoice #</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {feeHistory.map((item) => (
                        <TableRow key={item.invoice}>
                            <TableCell className="font-medium">{item.invoice}</TableCell>
                            <TableCell>{item.date}</TableCell>
                            <TableCell>{item.amount}</TableCell>
                            <TableCell>
                            <Badge variant={item.status === 'Paid' ? 'default' : 'destructive'}>{item.status}</Badge>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Pay Your Fees</CardTitle>
                    <CardDescription>Settle your outstanding payments.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex justify-between items-center">
                       <span>Tuition Fee</span>
                       <span className="font-medium">₹75,000.00</span>
                   </div>
                   <div className="flex justify-between items-center">
                       <span>Hostel Fee</span>
                       <span className="font-medium">₹50,000.00</span>
                   </div>
                    <div className="flex justify-between items-center text-muted-foreground">
                       <span>Late Fee Penalty</span>
                       <span className="font-medium">₹500.00</span>
                   </div>
                   <Separator/>
                   <div className="flex justify-between items-center text-lg font-bold">
                       <span>Total Due</span>
                       <span>₹1,25,500.00</span>
                   </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Pay Now</Button>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
