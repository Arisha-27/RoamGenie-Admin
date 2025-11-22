import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import logo from "@/assets/logo1.png";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Mail,
  Plane,
  Search,
  Megaphone,
  Package,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Contacts", url: "/admin/contacts", icon: Mail },
  { title: "Passports", url: "/admin/passports", icon: Plane },
  { title: "Search Logs", url: "/admin/search-logs", icon: Search },
  { title: "Campaigns", url: "/admin/campaigns", icon: Megaphone },
  { title: "Packages", url: "/admin/packages", icon: Package },
];

export function AdminSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const isCollapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path;

  return (
    <Sidebar className="bg-white border-none">
      <SidebarContent className="bg-white">
      <div className="p-4 m-3 bg-white rounded-xl shadow-sm border border-gray-100">
  {!isCollapsed ? (
    <div className="flex items-center gap-3">
      <img
        src={logo}
        alt="RoamGenie Logo"
        className="h-12 w-auto"
      />
      <span className="font-bold text-gray-800 text-lg">RoamGenie Admin</span>
    </div>
  ) : (
    <div className="flex justify-center">
      <img
        src={logo}
        alt="RoamGenie Logo"
        className="h-10 w-auto"
      />
    </div>
  )}
</div>


        <SidebarGroup className="mt-2">
          {!isCollapsed && (
            <SidebarGroupLabel className="text-gray-500 text-xs uppercase tracking-wider px-5 mb-2">
              Menu
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1 px-3">
              {menuItems.map((item) => {
                const active = isActive(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        end
                        className={`
                          flex items-center gap-3 px-4 py-3 rounded-xl
                          transition-all duration-200
                          ${active
                            ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 scale-105"
                            : "text-gray-600 hover:text-orange-600 hover:bg-orange-50 hover:shadow-md hover:scale-105"
                          }
                        `}
                      >
                        <item.icon
                          className={`h-5 w-5 ${active ? "text-white" : ""}`}
                        />
                        {!isCollapsed && (
                          <span className="font-medium">{item.title}</span>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}