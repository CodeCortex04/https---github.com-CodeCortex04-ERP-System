
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileDown, Users, BedDouble, AlertTriangle } from "lucide-react";

const reportTypes = [
  { title: "Hostel Occupancy Report", description: "Detailed list of students in each room and block.", icon: <Users className="h-8 w-8 text-primary" /> },
  { title: "Room Availability Report", description: "List of all vacant rooms across all hostel blocks.", icon: <BedDouble className="h-8 w-8 text-primary" /> },
  { title: "Defaulters List", description: "Students with pending hostel fee payments.", icon: <AlertTriangle className="h-8 w-8 text-destructive" /> },
];

export default function HostelReportsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Hostel Reports</CardTitle>
          <CardDescription>Generate and download various hostel-related reports.</CardDescription>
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
                            <SelectItem value="occupancy">Hostel Occupancy Report</SelectItem>
                            <SelectItem value="availability">Room Availability Report</SelectItem>
                            <SelectItem value="defaulters">Defaulters List</SelectItem>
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reportTypes.map((report) => (
          <Card key={report.title}>
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                {report.icon}
              </div>
              <CardTitle>{report.title}</CardTitle>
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
