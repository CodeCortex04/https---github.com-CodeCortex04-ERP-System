
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, PlusCircle } from "lucide-react";

const transactions = [
  { id: 'HTXN001', studentName: 'Rohan Sharma', room: 'A-101', amount: '₹80,000', status: 'Paid', date: '2023-07-10' },
  { id: 'HTXN002', studentName: 'Priya Patel', room: 'C-202', amount: '₹80,000', status: 'Paid', date: '2023-07-12' },
  { id: 'HTXN003', studentName: 'Amit Singh', room: 'B-301', amount: '₹40,000', status: 'Partial', date: '2023-07-15' },
  { id: 'HTXN004', studentName: 'Sunita Gupta', room: 'D-404', amount: '₹80,000', status: 'Due', date: '-' },
];

export default function HostelFeeCollectionPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Hostel Fee Collection</CardTitle>
            <CardDescription>Track and manage student hostel fee payments.</CardDescription>
        </div>
        <Button>
            <PlusCircle className="h-4 w-4 mr-2" />
            Record Payment
        </Button>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by student name or room..." className="pl-8" />
            </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student Name</TableHead>
              <TableHead>Room No.</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell className="font-medium">{tx.studentName}</TableCell>
                <TableCell>{tx.room}</TableCell>
                <TableCell>{tx.amount}</TableCell>
                <TableCell>{tx.date}</TableCell>
                <TableCell>
                  <Badge variant={
                    tx.status === 'Paid' ? 'default' :
                    tx.status === 'Partial' ? 'secondary' : 'destructive'
                  }>{tx.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
