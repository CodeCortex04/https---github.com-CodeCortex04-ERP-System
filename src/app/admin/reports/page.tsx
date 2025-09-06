
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileDown, Users, CircleDollarSign, BarChart2, FileCheck } from "lucide-react";

const reportTypes = [
  { title: "Student Enrollment Report", description: "List of all students enrolled by department and year.", icon: <Users className="h-8 w-8 text-primary" /> },
  { title: "Financial Report", description: "Summary of fee collections, pending dues, and revenue.", icon: <CircleDollarSign className="h-8 w-8 text-primary" /> },
  { title: "Academic Performance Report", description: "Analysis of student results and grade distributions.", icon: <BarChart2 className="h-8 w-8 text-primary" /> },
  { title: "Document Verification Report", description: "Status of all submitted and verified documents.", icon: <FileCheck className="h-8 w-8 text-primary" /> },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>System Reports</CardTitle>
          <CardDescription>Generate and download various system-wide reports.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                <div className="grid gap-2 w-full sm:w-1/2">
                    <label htmlFor="report-type">Report Type</label>
                    <Select>
                        <SelectTrigger id="report-type">
                            <SelectValue placeholder="Select a report to generate" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="enrollment">Student Enrollment Report</SelectItem>
                            <SelectItem value="financial">Financial Report</SelectItem>
                            <SelectItem value="academic">Academic Performance Report</SelectItem>
                            <SelectItem value="document">Document Verification Report</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="grid gap-2 w-full sm:w-1/4">
                    <label htmlFor="format">Format</label>
                    <Select defaultValue="pdf">
                        <SelectTrigger id="format">
                            <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="pdf">PDF</SelectItem>
                            <SelectItem value="csv">CSV</SelectItem>
                            <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Button>
                    <FileDown className="h-4 w-4 mr-2"/>
                    Generate Report
                </Button>
            </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {reportTypes.map((report) => (
          <Card key={report.title}>
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                {report.icon}
              </div>
              <div>
                <CardTitle>{report.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{report.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
