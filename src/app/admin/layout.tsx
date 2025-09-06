import type { ReactNode } from 'react';
import { Settings, Users, BookOpen, BarChart2, Bell } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: <BarChart2 /> },
  { label: 'User Management', href: '/admin/users', icon: <Users /> },
  { label: 'Course Management', href: '/admin/courses', icon: <BookOpen /> },
  { label: 'System Settings', href: '/admin/settings', icon: <Settings /> },
  { label: 'Notifications', href: '/admin/notifications', icon: <Bell /> },
];

const user = {
  name: 'Admin User',
  email: 'admin@codecortex.edu',
  avatar: 'https://i.pravatar.cc/150?u=admin',
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      navItems={navItems}
      user={user}
      title="Administrator Portal"
    >
      {children}
    </DashboardLayout>
  );
}
