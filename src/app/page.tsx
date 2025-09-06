import Link from "next/link";
import { ArrowRight, BookUser, GraduationCap, Shield, UserSquare, Home as HomeIcon, CheckCircle } from "lucide-react";
import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";

const roles = [
  {
    name: "Administrator",
    description: "Complete system management and oversight.",
    icon: <Shield className="h-8 w-8 text-primary" />,
    href: "/admin",
    features: [
      "Faculty & Student Management",
      "Fee Collection Overview",
      "Results & Analytics",
      "Document Verification",
      "System Reports",
    ],
    buttonText: "Admin Login",
  },
  {
    name: "Faculty",
    description: "Teaching and student guidance management.",
    icon: <BookUser className="h-8 w-8 text-primary" />,
    href: "/faculty",
    features: [
        "Class Scheduling",
        "Attendance Management",
        "Result Entry",
        "Student Progress",
        "Teaching Hours",
    ],
    buttonText: "Faculty Login",
  },
  {
    name: "Student",
    description: "Academic progress and hostel management.",
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    href: "/student",
    features: [
        "Academic Calendar",
        "Attendance Tracking",
        "Fee Payment",
        "Exam Forms",
        "Document Submission",
    ],
    buttonText: "Student Login",
  },
  {
    name: "Parent",
    description: "Monitor child's academic progress and activities.",
    icon: <UserSquare className="h-8 w-8 text-primary" />,
    href: "/parent",
    features: [
        "Academic Progress",
        "Attendance Monitoring",
        "Fee Status",
        "Communication",
        "Results Overview",
    ],
    buttonText: "Parent Login",
  },
  {
    name: "Warden",
    description: "Hostel management and student welfare.",
    icon: <HomeIcon className="h-8 w-8 text-primary" />,
    href: "/warden",
    features: [
        "Hostel Management",
        "Fee Collection",
        "Gate Pass Approvals",
        "Student Information",
        "Occupancy Reports",
    ],
    buttonText: "Warden Login",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-background">
       <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-200/[0.05] [mask-image:linear-gradient(to_bottom,white_10%,transparent__90%)]"></div>
      <div className="text-center mb-12 z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground">
          CodeCortex ERP
        </h1>
        <p className="text-muted-foreground mt-4 text-lg md:text-xl max-w-2xl">
          A unified platform for seamless educational management. Select your portal to begin.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl z-10">
        {roles.map((role) => (
          <GlassCard key={role.name} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  {role.icon}
                </div>
                <div>
                  <CardTitle className="text-2xl text-foreground">{role.name}</CardTitle>
                  <CardDescription className="text-sm">{role.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {role.features.map((feature) =>(
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <div className="p-6 pt-4">
              <Link href={role.href} className="w-full">
                <Button className="w-full">
                  {role.buttonText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </main>
  );
}
