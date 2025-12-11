"use client";

import * as React from "react";
import {
  BookOpen,
  CalendarCheck,
  Briefcase,
  Building2,
  Users,
  Settings2,
  LifeBuoy,
  Send,
  Command,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { User } from "@/types/user";

// Admin Sidebar Data
const adminSidebar = [
  { title: "Dashboard", url: "/dashboard", icon: Briefcase, items: [] },
  {
    title: "Leave Management",
    url: "/leave",
    icon: BookOpen,
    items: [
      { title: "Leave Requests", url: "/leave/requests" },
      { title: "Approvals", url: "/leave/approvals" },
      { title: "Leave Types", url: "/leave/types" },
      { title: "Public Holidays", url: "/leave/holidays" },
    ],
  },
  {
    title: "Organization",
    url: "/organization/employees",
    icon: Building2,
    items: [
      { title: "Employees", url: "/organization/employees" },
      { title: "Departments", url: "/organization/departments" },
      { title: "Positions", url: "/organization/positions" },
    ],
  },
  {
    title: "Attendance",
    url: "/attendance",
    icon: CalendarCheck,
    items: [
      { title: "Timesheets", url: "/attendance/timesheets" },
      { title: "Schedules", url: "/attendance/schedules" },
    ],
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings2,
    items: [
      { title: "General", url: "/settings/general" },
      { title: "Team", url: "/settings/team" },
    ],
  },
];

// Regular User Sidebar Data
const userSidebar = [
  { title: "Portal", url: "/portal", icon: Briefcase, items: [] },
];

export function AppSidebar({ user, ...props }: { user?: User }) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/portal">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">
                    {user?.company || "Leave Management System"}
                  </span>
                  <span className="truncate text-xs">
                    {user?.role || "User"}
                  </span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain groupLabel="Self Service" items={userSidebar} />
        {/* <NavSecondary
          items={[
            { title: "Support", url: "#", icon: LifeBuoy },
            { title: "Feedback", url: "#", icon: Send },
          ]}
          className="mt-auto"
        /> */}
        {user?.isAdmin && <NavMain groupLabel="Admin" items={adminSidebar} />}
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            name: user?.name || "Guest",
            email: user?.email || "guest@example.com",
            avatar: user?.avatar || "/avatars/default.png",
          }}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
