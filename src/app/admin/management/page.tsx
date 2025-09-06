
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, Search, FileDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";

const students = [
  { id: 'S001', name: 'Alex Johnson', email: 'alex.j@codecortex.edu', department: 'Computer Science', year: '2nd', status: 'Active' },
  { id: 'S002', name: 'Maria Garcia', email: 'maria.g@codecortex.edu', department: 'Mechanical Engineering', year: '4th', status: 'Active' },
  { id: 'S003', name: 'James Smith', email: 'james.s@codecortex.edu', department: 'Civil Engineering', year: '1st', status: 'On Leave' },
  { id: 'S004', name: 'Patricia Brown', email: 'patricia.b@codecortex.edu', department: 'Computer Science', year: '3rd', status: 'Active' },
];

const faculty = [
  { id: 'F001', name: 'Dr. Evelyn Reed', email: 'e.reed@codecortex.edu', department: 'Computer Science', role: 'Professor', status: 'Active' },
  { id: 'F002', name: 'Dr. Michael Chen', email: 'm.chen@codecortex.edu', department: 'Mechanical Engineering', role: 'Asst. Professor', status: 'Active' },
  { id: 'F003', name: 'Dr. Sarah Davis', email: 's.davis@codecortex.edu', department: 'Civil Engineering', role: 'Professor', status: 'On Sabbatical' },
];

export default function ManagementPage() {
  return (
    <Tabs defaultValue="students">
      <div className="flex items-center justify-between mb-6">
        <TabsList>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="faculty">Faculty</TabsTrigger>
        </TabsList>
        <div className="flex items-center gap-2">
            <Button variant="outline">
                <FileDown className="h-4 w-4 mr-2" />
                Export
            </Button>
            <Button>
                <PlusCircle className="h-4 w-4 mr-2" />
                Add New
            </Button>
        </div>
      </div>
      <TabsContent value="students">
        <Card>
          <CardHeader>
            <CardTitle>Student Management</CardTitle>
            <CardDescription>View, edit, and manage student records.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search students..." className="pl-8" />
                </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.id}</TableCell>
                    <TableCell>
                        <div className="font-medium">{student.name}</div>
                        <div className="text-sm text-muted-foreground">{student.email}</div>
                    </TableCell>
                    <TableCell>{student.department}</TableCell>
                    <TableCell>{student.year}</TableCell>
                    <TableCell>
                      <Badge variant={student.status === 'Active' ? 'default' : 'secondary'}>{student.status}</Badge>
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
                                <DropdownMenuItem>Edit Record</DropdownMenuItem>
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-destructive">Delete Record</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="faculty">
        <Card>
          <CardHeader>
            <CardTitle>Faculty Management</CardTitle>
            <CardDescription>View, edit, and manage faculty records.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="mb-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search faculty..." className="pl-8" />
                </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Faculty ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {faculty.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell className="font-medium">{member.id}</TableCell>
                    <TableCell>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-sm text-muted-foreground">{member.email}</div>
                    </TableCell>
                    <TableCell>{member.department}</TableCell>
                    <TableCell>{member.role}</TableCell>
                    <TableCell>
                        <Badge variant={member.status === 'Active' ? 'default' : 'secondary'}>{member.status}</Badge>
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
                                <DropdownMenuItem>Edit Record</DropdownMenuItem>
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-destructive">Delete Record</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
