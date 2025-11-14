import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { HomeIcon, KanbanIcon, ScrollTextIcon } from "lucide-react";
import Link from "next/link";

export function Sidenav() {
  const sidebarItems = [
    {
      icon: <HomeIcon className="w-4 h-4" />,
      label: "Home",
      href: "/",
    },
    {
      icon: <KanbanIcon className="w-4 h-4" />,
      label: "Work orders",
      href: "/work-orders",
    },
    {
      icon: <ScrollTextIcon className="w-4 h-4" />,
      label: "Assets",
      href: "/assets",
    },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarGroupLabel className="text-2xl font-bold text-black">
          Mini Tractian
        </SidebarGroupLabel>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarItems.map((item) => (
                <SidebarItem key={item.href} {...item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}

const SidebarItem = ({
  icon,
  label,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
}) => {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild>
        <Link href={href}>
          {icon}
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};
