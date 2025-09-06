import type { ReactNode } from 'react';
import { LayoutDashboard, Book, Users, ClipboardList, MessageSquare } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Dashboard', href: '/faculty', icon: <LayoutDashboard /> },
  { label: 'My Courses', href: '/faculty/courses', icon: <Book /> },
  { label: 'My Students', href: '/faculty/students', icon: <Users /> },
  { label: 'Grades', href: '/faculty/grades', icon: <ClipboardList /> },
  { label: 'Messages', href: '/faculty/messages', icon: <MessageSquare /> },
];

const user = {
  name: 'Dr. Evelyn Reed',
  email: 'e.reed@codecortex.edu',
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
