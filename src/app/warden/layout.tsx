import type { ReactNode } from 'react';
import { Home, Users, Wrench, Utensils, ShieldAlert } from 'lucide-react';
import DashboardLayout from '@/components/common/DashboardLayout';

const navItems = [
  { label: 'Hostel Dashboard', href: '/warden', icon: <Home /> },
  { label: 'Resident Management', href: '/warden/residents', icon: <Users /> },
  { label: 'Maintenance', href: '/warden/maintenance', icon: <Wrench /> },
  { label: 'Mess Management', href: '/warden/mess', icon: <Utensils /> },
  { label: 'Complaints', href: '/warden/complaints', icon: <ShieldAlert /> },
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
