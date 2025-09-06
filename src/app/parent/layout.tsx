import type { ReactNode } from 'react';
import { LayoutDashboard, TrendingUp, CalendarCheck, Wallet, MessageCircle, BookOpen } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Dashboard', href: '/parent', icon: <LayoutDashboard /> },
  { label: 'Academic Progress', href: '/parent/progress', icon: <TrendingUp /> },
  { label: 'Attendance Monitoring', href: '/parent/attendance', icon: <CalendarCheck /> },
  { label: 'Fee Status', href: '/parent/fees', icon: <Wallet /> },
  { label: 'Communication', href: '/parent/communication', icon: <MessageCircle /> },
  { label: 'Results Overview', href: '/parent/results', icon: <BookOpen /> },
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
