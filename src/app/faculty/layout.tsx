import type { ReactNode } from "react";
import DashboardLayout from "@/components/common/DashboardLayout";
import { Home, Book, Users, ClipboardCheck } from "lucide-react";

const navItems = [
  { href: "/faculty", label: "Dashboard", icon: <Home className="h-5 w-5" /> },
  { href: "#", label: "My Classes", icon: <Book className="h-5 w-5" /> },
  { href: "#", label: "Students", icon: <Users className="h-5 w-5" /> },
  { href: "#", label: "Assignments", icon: <ClipboardCheck className="h-5 w-5" /> },
];

export default function FacultyLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} dashboardName="Faculty">
      {children}
    </DashboardLayout>
  );
}
