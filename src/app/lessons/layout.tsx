import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { BookOpen, LayoutDashboard, ChevronLeft } from "lucide-react";
import { Icons } from "@/components/icons";
import { modules } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function LessonsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background font-body">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="border-r border-sidebar-border"
        >
          <SidebarHeader>
            <Link href="/" className="flex items-center gap-2">
              <Icons.logo className="size-8 text-primary" />
              <span className="text-lg font-semibold font-headline text-foreground group-data-[collapsible=icon]:hidden">
                Parakram
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {modules.map((module) => (
                <SidebarMenuItem key={module.id}>
                  <SidebarMenuButton href="#" isCollapsible={false}>
                    <BookOpen />
                    <span>{module.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <main className="p-4 lg:p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

    