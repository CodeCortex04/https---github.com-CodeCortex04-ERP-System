import type { ReactNode } from 'react';
import { LayoutDashboard, Calendar, CheckCircle2, Wallet, ClipboardEdit, FileUp } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Dashboard', href: '/student', icon: <LayoutDashboard /> },
  { label: 'Academic Calendar', href: '/student/calendar', icon: <Calendar /> },
  { label: 'Attendance Tracking', href: '/student/attendance', icon: <CheckCircle2 /> },
  { label: 'Fee Payment', href: '/student/fees', icon: <Wallet /> },
  { label: 'Exam Forms', href: '/student/exams', icon: <ClipboardEdit /> },
  { label: 'Document Submission', href: '/student/documents', icon: <FileUp /> },
];

const user = {
  name: 'Rohan Sharma',
  email: 'rohan.s@codecortex.edu',
  avatar: 'https://i.pravatar.cc/150?u=student',
};

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      navItems={navItems}
      user={user}
      title="Student Portal"
    >
      {children}
    </DashboardLayout>
  );
}
