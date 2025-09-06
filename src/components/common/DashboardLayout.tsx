
"use client";

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ChevronsLeft, Home, UserCircle2 } from 'lucide-react';

const CodeCortexLogo = () => (
    <svg
      width="150"
      height="40"
      viewBox="0 0 150 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-sidebar-foreground group-data-[collapsible=icon]:hidden"
    >
      <path
        d="M23.6,14.6c-1.3-1.4-3-2.3-4.9-2.7c-1.9-0.4-3.9-0.2-5.7,0.5c-1.8,0.7-3.4,1.9-4.7,3.4c-1.2,1.5-2,3.3-2.2,5.2
        c-0.2,1.9,0.2,3.9,1,5.6c0.8,1.7,2.1,3.2,3.7,4.3c1.6,1.1,3.5,1.8,5.5,1.9c2,0.1,4-0.3,5.8-1.1c1.8-0.8,3.3-2.1,4.5-3.7
        c1.2-1.6,1.9-3.5,2.1-5.5c0.2-2-0.2-4-1-5.8C25.5,16.5,24.7,15.4,23.6,14.6z M16.9,28.8c-0.9,0-1.8-0.2-2.6-0.7
        c-0.8-0.5-1.5-1.2-2-2c-0.5-0.8-0.8-1.8-0.8-2.7s0.3-1.9,0.8-2.7c0.5-0.8,1.2-1.5,2-2c0.8-0.5,1.7-0.7,2.6-0.7s1.8,0.2,2.6,0.7
        c0.8,0.5,1.5,1.2,2,2c0.5,0.8,0.8,1.8,0.8,2.7s-0.3,1.9-0.8,2.7c-0.5-0.8-1.2,1.5-2,2C18.7,28.5,17.8,28.8,16.9,28.8z"
        fill="currentColor"
      />
      <text x="35" y="27" fontFamily="Rubik, sans-serif" fontSize="16" fontWeight="500" fill="currentColor">
        CODE
      </text>
      <text x="85" y="27" fontFamily="Rubik, sans-serif" fontSize="16" fontWeight="500" fill="hsl(var(--primary))">
        CORTEX
      </text>
    </svg>
  );

type NavItem = {
  label: string;
  href: string;
  icon: ReactNode;
};

type User = {
  name: string;
  email: string;
  avatar: string;
};

type DashboardLayoutProps = {
  children: ReactNode;
  navItems: NavItem[];
  user: User;
  title: string;
};

export default function DashboardLayout({
  children,
  navItems,
  user,
  title,
}: DashboardLayoutProps) {
  const pathname = usePathname();

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return names[0][0];
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/">
                    <Home className="h-5 w-5" />
                </Link>
            </Button>
            <CodeCortexLogo />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton isActive={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))}>
                    {item.icon}
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            {/* Footer can be used for logout button or other actions */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background px-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-xl font-semibold">{title}</h1>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>
                    <UserCircle2 className="h-9 w-9 text-muted-foreground" />
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
