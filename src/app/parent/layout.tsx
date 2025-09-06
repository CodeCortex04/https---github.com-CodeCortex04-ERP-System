import type { ReactNode } from "react";
import DashboardLayout from "@/components/common/DashboardLayout";
import { Home, BarChart2, Wallet, MessageSquare } from "lucide-react";

const navItems = [
  { href: "/parent", label: "Dashboard", icon: <Home className="h-5 w-5" /> },
  { href: "#", label: "Academic Progress", icon: <BarChart2 className="h-5 w-5" /> },
  { href: "#", label: "Fee Payment", icon: <Wallet className="h-5 w-5" /> },
  { href: "#", label: "Messages", icon: <MessageSquare className="h-5 w-5" /> },
];

export default function ParentLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} dashboardName="Parent">
      {children}
    </DashboardLayout>
  );
}
