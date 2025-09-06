
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlusCircle, Send } from 'lucide-react';

const messages = [
  { 
    id: 1,
    facultyName: 'Dr. Anjali Verma',
    subject: 'Query about Mid-Term Grades',
    snippet: 'Dear Dr. Verma, I wanted to inquire about Rohan\'s performance...',
    date: '2023-10-22',
    avatar: ''
  },
  { 
    id: 2,
    facultyName: 'Mr. Vikram Kumar',
    subject: 'Request for Parent-Teacher Meeting',
    snippet: 'Hello Mr. Kumar, I would like to schedule a meeting to discuss...',
    date: '2023-10-20',
    avatar: ''
   },
];

const faculty = [
  { id: 'F001', name: 'Dr. Anjali Verma', department: 'Computer Science' },
  { id: 'F002', name: 'Dr. Vikram Kumar', department: 'Mechanical Engineering' },
  { id: 'F003', name: 'Dr. Meena Reddy', department: 'Civil Engineering' },
];


export default function CommunicationPage() {
    const [open, setOpen] = useState(false);
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Communication Hub</CardTitle>
            <CardDescription>Send messages and view correspondence with faculty.</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="h-4 w-4 mr-2"/>
                    New Message
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Compose New Message</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="faculty" className="text-right">
                            To
                        </Label>
                        <Select>
                            <SelectTrigger id="faculty" className="col-span-3">
                                <SelectValue placeholder="Select a faculty member" />
                            </SelectTrigger>
                            <SelectContent>
                                {faculty.map(f => (
                                    <SelectItem key={f.id} value={f.id}>{f.name} ({f.department})</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="subject" className="text-right">
                            Subject
                        </Label>
                        <Input id="subject" placeholder="Enter message subject" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="message" className="text-right mt-2">
                            Message
                        </Label>
                        <Textarea id="message" placeholder="Type your message here." className="col-span-3" rows={6}/>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                         <Button variant="ghost">Cancel</Button>
                    </DialogClose>
                    <Button type="submit" onClick={() => setOpen(false)}>
                        <Send className="h-4 w-4 mr-2"/>
                        Send Message
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
            {messages.map(message => (
                <div key={message.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={message.avatar} alt={message.facultyName} />
                        <AvatarFallback>{message.facultyName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex justify-between items-center">
                            <p className="font-semibold">{message.facultyName}</p>
                            <p className="text-xs text-muted-foreground">{message.date}</p>
                        </div>
                        <p className="text-sm font-medium">{message.subject}</p>
                        <p className="text-sm text-muted-foreground truncate">{message.snippet}</p>
                    </div>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
