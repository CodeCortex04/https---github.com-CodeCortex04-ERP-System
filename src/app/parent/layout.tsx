import type { ReactNode } from 'react';
import { User, BarChart, CalendarCheck, Wallet, MessageCircle } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'My Child', href: '/parent', icon: <User /> },
  { label: 'Grades', href: '/parent/grades', icon: <BarChart /> },
  { label: 'Attendance', href: '/parent/attendance', icon: <CalendarCheck /> },
  { label: 'Fees', href: '/parent/fees', icon: <Wallet /> },
  { label: 'Messages', href: '/parent/messages', icon: <MessageCircle /> },
];

const user = {
  name: 'Sarah Johnson',
  email: 's.johnson@email.com',
  avatar: 'https://i.pravatar.cc/150?u=parent',
};

export default function ParentLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      navItems={navItems}
      user={user}
      title="Parent Portal"
    >
      {children}
    </DashboardLayout>
  );
}
