
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Download } from "lucide-react";

const paymentHistory = [
  { invoiceId: 'INV001', date: '2023-07-15', amount: '₹75,000', status: 'Paid', method: 'Online Banking' },
  { invoiceId: 'INV002', date: '2024-01-15', amount: '₹75,000', status: 'Paid', method: 'Credit Card' },
  { invoiceId: 'INV003', date: '2024-03-15', amount: '₹25,000', status: 'Due', method: '-' },
];

export default function FeeStatusPage() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Fee Payment History</CardTitle>
                        <CardDescription>A record of all past fee payments for Rohan Sharma.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Invoice #</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paymentHistory.map((item) => (
                        <TableRow key={item.invoiceId}>
                            <TableCell className="font-medium">{item.invoiceId}</TableCell>
                            <TableCell>{item.date}</TableCell>
                            <TableCell>{item.amount}</TableCell>
                            <TableCell>
                            <Badge variant={item.status === 'Paid' ? 'default' : 'destructive'}>{item.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                {item.status === 'Paid' && (
                                    <Button variant="outline" size="sm">
                                        <Download className="h-4 w-4 mr-2" />
                                        Receipt
                                    </Button>
                                )}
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
                    <CardTitle>Outstanding Fees</CardTitle>
                    <CardDescription>Settle the upcoming payments.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex justify-between items-center">
                       <span>Tuition Fee</span>
                       <span className="font-medium">₹75,000.00</span>
                   </div>
                   <div className="flex justify-between items-center text-muted-foreground">
                       <span>Late Fee Penalty</span>
                       <span className="font-medium">₹0.00</span>
                   </div>
                   <Separator/>
                   <div className="flex justify-between items-center text-lg font-bold">
                       <span>Total Due</span>
                       <span>₹75,000.00</span>
                   </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Proceed to Pay</Button>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
