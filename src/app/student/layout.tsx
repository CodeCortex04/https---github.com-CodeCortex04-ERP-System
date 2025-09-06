import type { ReactNode } from "react";
import DashboardLayout from "@/components/common/DashboardLayout";
import { Home, GraduationCap, Calendar, BarChart2 } from "lucide-react";

const navItems = [
  { href: "/student", label: "Dashboard", icon: <Home className="h-5 w-5" /> },
  { href: "#", label: "My Courses", icon: <GraduationCap className="h-5 w-5" /> },
  { href: "#", label: "Schedule", icon: <Calendar className="h-5 w-5" /> },
  { href: "#", label: "Results", icon: <BarChart2 className="h-5 w-5" /> },
];

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} dashboardName="Student">
      {children}
    </DashboardLayout>
  );
}
