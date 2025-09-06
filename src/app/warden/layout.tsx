import type { ReactNode } from 'react';
import { Home, CircleDollarSign, BadgeCheck, Users, AreaChart, LayoutDashboard } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Dashboard', href: '/warden', icon: <LayoutDashboard /> },
  { label: 'Hostel Management', href: '/warden/hostels', icon: <Home /> },
  { label: 'Fee Collection', href: '/warden/fees', icon: <CircleDollarSign /> },
  { label: 'Gate Pass Approvals', href: '/warden/gatepass', icon: <BadgeCheck /> },
  { label: 'Student Information', href: '/warden/students', icon: <Users /> },
  { label: 'Occupancy Reports', href: '/warden/reports', icon: <AreaChart /> },
];

const user = {
  name: 'Mr. David Chen',
  email: 'd.chen@codecortex.edu',
  avatar: 'https://i.pravatar.cc/150?u=warden',
};

export default function WardenLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout
      navItems={navItems}
      user={user}
      title="Warden Portal"
    >
      {children}
    </DashboardLayout>
  );
}
