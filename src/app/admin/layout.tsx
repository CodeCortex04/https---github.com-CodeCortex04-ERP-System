import type { ReactNode } from 'react';
import { Users, CircleDollarSign, BarChart2, FileCheck, FileText, LayoutDashboard } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard /> },
  { label: 'Faculty & Student Management', href: '/admin/management', icon: <Users /> },
  { label: 'Fee Collection', href: '/admin/fees', icon: <CircleDollarSign /> },
  { label: 'Results & Analytics', href: '/admin/analytics', icon: <BarChart2 /> },
  { label: 'Document Verification', href: '/admin/documents', icon: <FileCheck /> },
  { label: 'System Reports', href: '/admin/reports', icon: <FileText /> },
];

const user = {
  name: 'Prakash Sharma',
  email: 'p.sharma@codecortex.edu',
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
