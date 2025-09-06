
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";

const gatePasses = [
  { id: 'GP001', studentName: 'Alex Johnson', reason: 'Weekend at home', requested: '2023-05-12', status: 'Pending' },
  { id: 'GP002', studentName: 'Maria Garcia', reason: 'Medical appointment', requested: '2023-05-11', status: 'Approved' },
  { id: 'GP003', studentName: 'James Smith', reason: 'Family function', requested: '2023-05-10', status: 'Rejected' },
  { id: 'GP004', studentName: 'Patricia Brown', reason: 'Local guardian visit', requested: '2023-05-09', status: 'Pending' },
];

export default function GatePassPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Gate Pass Approvals</CardTitle>
        <CardDescription>Review and approve or reject student gate pass requests.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Request ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Requested On</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {gatePasses.map((pass) => (
              <TableRow key={pass.id}>
                <TableCell className="font-medium">{pass.id}</TableCell>
                <TableCell>{pass.studentName}</TableCell>
                <TableCell>{pass.reason}</TableCell>
                <TableCell>{pass.requested}</TableCell>
                <TableCell>
                  <Badge variant={
                    pass.status === 'Approved' ? 'default' :
                    pass.status === 'Pending' ? 'secondary' : 'destructive'
                  }>{pass.status}</Badge>
                </TableCell>
                <TableCell className="text-center">
                    {pass.status === 'Pending' && (
                        <div className="flex gap-2 justify-center">
                            <Button variant="outline" size="icon">
                                <Check className="h-4 w-4"/>
                            </Button>
                             <Button variant="outline" size="icon">
                                <X className="h-4 w-4"/>
                            </Button>
                        </div>
                    )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
