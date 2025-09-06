import Link from "next/link";
import { ArrowRight, BookUser, GraduationCap, Shield, UserSquare, Home as HomeIcon } from "lucide-react";
import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";

const roles = [
  {
    name: "Administrator",
    description: "Full system oversight and user management.",
    icon: <Shield className="h-12 w-12 text-primary" />,
    href: "/admin",
  },
  {
    name: "Faculty",
    description: "Manage classes, track student progress.",
    icon: <BookUser className="h-12 w-12 text-primary" />,
    href: "/faculty",
  },
  {
    name: "Student",
    description: "Access courses, grades, and schedules.",
    icon: <GraduationCap className="h-12 w-12 text-primary" />,
    href: "/student",
  },
  {
    name: "Parent",
    description: "Monitor academic progress and communicate.",
    icon: <UserSquare className="h-12 w-12 text-primary" />,
    href: "/parent",
  },
  {
    name: "Warden",
    description: "Oversee hostel management and residents.",
    icon: <HomeIcon className="h-12 w-12 text-primary" />,
    href: "/warden",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary drop-shadow-md">
          CodeCortex ERP
        </h1>
        <p className="text-primary/80 mt-4 text-lg md:text-xl max-w-2xl">
          A unified platform for seamless educational management. Select your portal to begin.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {roles.map((role) => (
          <Link href={role.href} key={role.name} className="group">
            <GlassCard className="h-full flex flex-col">
              <CardHeader>
                <div className="flex items-start gap-4">
                  {role.icon}
                  <CardTitle className="font-headline text-2xl text-primary mt-1">{role.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-base text-primary/70">{role.description}</CardDescription>
              </CardContent>
              <div className="flex justify-end p-6 pt-0">
                  <ArrowRight className="h-6 w-6 text-primary/50 group-hover:text-primary transition-colors duration-300" />
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </main>
  );
}
