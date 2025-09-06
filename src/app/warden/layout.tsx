import type { ReactNode } from "react";
import DashboardLayout from "@/components/common/DashboardLayout";
import { Home, BedDouble, Users, Wrench } from "lucide-react";

const navItems = [
  { href: "/warden", label: "Dashboard", icon: <Home className="h-5 w-5" /> },
  { href: "#", label: "Room Allotment", icon: <BedDouble className="h-5 w-5" /> },
  { href: "#", label: "Residents", icon: <Users className="h-5 w-5" /> },
  { href: "#", label: "Maintenance", icon: <Wrench className="h-5 w-5" /> },
];

export default function WardenLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} dashboardName="Warden">
      {children}
    </DashboardLayout>
  );
}
