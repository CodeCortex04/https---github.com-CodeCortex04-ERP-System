
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Upload, Eye } from "lucide-react";

const documents = [
  { id: 'DOC01', type: '10th Marksheet', status: 'Verified' },
  { id: 'DOC02', type: '12th Marksheet', status: 'Verified' },
  { id: 'DOC03', type: 'Transfer Certificate', status: 'Pending' },
  { id: 'DOC04', type: 'Identity Proof (Aadhaar)', status: 'Rejected' },
];

export default function DocumentSubmissionPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Document Submission</CardTitle>
            <CardDescription>Upload and manage your required documents.</CardDescription>
        </div>
        <Button>
            <Upload className="h-4 w-4 mr-2"/>
            Upload New Document
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell className="font-medium">{doc.type}</TableCell>
                <TableCell>
                  <Badge variant={
                    doc.status === 'Verified' ? 'default' :
                    doc.status === 'Pending' ? 'secondary' : 'destructive'
                  }>{doc.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2"/>
                        View
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
