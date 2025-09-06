import type { ReactNode } from 'react';
import { LayoutDashboard, Book, ClipboardCheck, Calendar, Wallet } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Dashboard', href: '/student', icon: <LayoutDashboard /> },
  { label: 'My Courses', href: '/student/courses', icon: <Book /> },
  { label: 'My Grades', href: '/student/grades', icon: <ClipboardCheck /> },
  { label: 'Schedule', href: '/student/schedule', icon: <Calendar /> },
  { label: 'Fees', href: '/student/fees', icon: <Wallet /> },
];

const user = {
  name: 'Alex Johnson',
  email: 'alex.j@codecortex.edu',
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
