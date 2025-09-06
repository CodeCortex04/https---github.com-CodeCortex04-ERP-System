
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Download, Eye, CheckCircle, XCircle } from "lucide-react";

const documents = [
  { id: 'DOC001', studentName: 'Alex Johnson', docType: '12th Marksheet', submitted: '2023-05-10', status: 'Pending' },
  { id: 'DOC002', studentName: 'Maria Garcia', docType: 'Transfer Certificate', submitted: '2023-05-09', status: 'Verified' },
  { id: 'DOC003', studentName: 'James Smith', docType: 'Identity Proof', submitted: '2023-05-08', status: 'Rejected' },
  { id: 'DOC004', studentName: 'Patricia Brown', docType: '10th Marksheet', submitted: '2023-05-07', status: 'Pending' },
];

export default function DocumentsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Document Verification</CardTitle>
        <CardDescription>Manage and verify student-submitted documents.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Document Type</TableHead>
              <TableHead>Submitted On</TableHead>
              <TableHead>Status</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell className="font-medium">{doc.id}</TableCell>
                <TableCell>{doc.studentName}</TableCell>
                <TableCell>{doc.docType}</TableCell>
                <TableCell>{doc.submitted}</TableCell>
                <TableCell>
                  <Badge variant={
                    doc.status === 'Verified' ? 'default' :
                    doc.status === 'Pending' ? 'secondary' : 'destructive'
                  }>{doc.status}</Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View Document</DropdownMenuItem>
                      <DropdownMenuItem><Download className="mr-2 h-4 w-4" /> Download</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem><CheckCircle className="mr-2 h-4 w-4" /> Approve</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive"><XCircle className="mr-2 h-4 w-4" /> Reject</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
