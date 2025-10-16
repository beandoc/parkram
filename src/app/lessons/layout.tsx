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
  SidebarTrigger,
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
    <>
        <Link href="/" className="flex items-center text-primary hover:underline mb-4">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Dashboard
        </Link>
        {children}
    </>
  );
}
