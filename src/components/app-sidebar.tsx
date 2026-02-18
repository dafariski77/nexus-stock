"use client";

import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { WarehouseSwitcher } from "@/components/warehouse-switcher";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <WarehouseSwitcher />
      </SidebarHeader>
      <SidebarContent>
        {/* Placeholder for Navigation Groups */}
        <div className="p-4 text-sm text-muted-foreground">
          Navigation items will be added here.
        </div>
      </SidebarContent>
      <SidebarFooter>
        {/* Placeholder for User Profile */}
        <div className="p-4 text-sm text-muted-foreground">User Profile</div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
