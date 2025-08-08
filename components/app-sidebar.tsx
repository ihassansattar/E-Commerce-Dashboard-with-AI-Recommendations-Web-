"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconInnerShadowTop,
  IconCategory,
  IconListDetails,
} from "@tabler/icons-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { NavUser } from "@/components/nav-user";

const MAX_VISIBLE_TYPES = 8;

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  types: string[];
}

export function AppSidebar({ types, ...props }: AppSidebarProps) {
  const pathname = usePathname();
  const [showAll, setShowAll] = useState(false);
  const visibleTypes = showAll ? types : types.slice(0, MAX_VISIBLE_TYPES);

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">Acme Inc.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {visibleTypes.map((type) => (
            <SidebarMenuItem key={type}>
              <SidebarMenuButton
                asChild
                isActive={pathname === `/dashboard?type=${type.toLowerCase()}`}
              >
                <Link href={type.toLowerCase() === 'all' ? '/dashboard' : `/dashboard?type=${type.toLowerCase()}`}>
                  <IconCategory className="!size-5" />
                  <span className="capitalize">{type}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}

          {types.length > MAX_VISIBLE_TYPES && (
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setShowAll(!showAll)}
                className="text-sm text-blue-600 hover:underline"
              >
                <IconListDetails className="!size-5" />
                {showAll ? "Show Less" : "View All"}
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <NavUser
          user={{
            name: "Micheal",
            email: "m@gmail.com",
            avatar: "/avatars/shadcn.jpg",
          }}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
