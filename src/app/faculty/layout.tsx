import type { ReactNode } from 'react';
import { LayoutDashboard, CalendarDays, ClipboardList, FileSignature, TrendingUp, Clock } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Dashboard', href: '/faculty', icon: <LayoutDashboard /> },
  { label: 'Class Scheduling', href: '/faculty/schedule', icon: <CalendarDays /> },
  { label: 'Attendance Management', href: '/faculty/attendance', icon: <ClipboardList /> },
  { label: 'Result Entry', href: '/faculty/results', icon: <FileSignature /> },
  { label: 'Student Progress', href: '/faculty/progress', icon: <TrendingUp /> },
  { label: 'Teaching Hours', href: '/faculty/hours', icon: <Clock /> },
];

const user = {
  name: 'Dr. Anjali Verma',
  email: 'a.verma@codecortex.edu',
  avatar: 'https://i.pravatar.cc/150?u=faculty',
};

export default function FacultyLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      navItems={navItems}
      user={user}
      title="Faculty Portal"
    >
      {children}
    </DashboardLayout>
  );
}
