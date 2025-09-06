import type { ReactNode } from "react";
import DashboardLayout from "@/components/common/DashboardLayout";
import { Home, Users, Settings, BarChart3 } from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: <Home className="h-5 w-5" /> },
  { href: "#", label: "User Management", icon: <Users className="h-5 w-5" /> },
  { href: "#", label: "Analytics", icon: <BarChart3 className="h-5 w-5" /> },
  { href: "#", label: "System Settings", icon: <Settings className="h-5 w-5" /> },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} dashboardName="Administrator">
      {children}
    </DashboardLayout>
  );
}
