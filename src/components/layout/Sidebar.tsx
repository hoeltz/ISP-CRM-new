import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Users,
  UserPlus,
  Server,
  User,
  Package,
  FileText,
  HeadphonesIcon,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Settings,
  UserSearch,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
  isCollapsed?: boolean;
}

const NavItem = ({
  icon,
  label,
  href,
  isActive = false,
  isCollapsed = false,
}: NavItemProps) => {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Link
            to={href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-200",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
              isCollapsed && "justify-center px-2",
            )}
          >
            {icon}
            {!isCollapsed && <span>{label}</span>}
          </Link>
        </TooltipTrigger>
        {isCollapsed && <TooltipContent side="right">{label}</TooltipContent>}
      </Tooltip>
    </TooltipProvider>
  );
};

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const navItems = [
    {
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
      href: "/dashboard",
    },
    {
      icon: <UserSearch size={20} />,
      label: "Suspects",
      href: "/suspects",
    },
    {
      icon: <UserPlus size={20} />,
      label: "Sales Prospects",
      href: "/sales-prospects",
    },
    { icon: <Users size={20} />, label: "Customers", href: "/customers" },
    { icon: <Server size={20} />, label: "NAS Data", href: "/nas-data" },
    { icon: <User size={20} />, label: "User Data", href: "/user-data" },
    {
      icon: <Package size={20} />,
      label: "Plans & Subscriptions",
      href: "/plans",
    },
    { icon: <FileText size={20} />, label: "Invoices", href: "/invoices" },
    {
      icon: <HeadphonesIcon size={20} />,
      label: "Customer Support",
      href: "/customer-support",
    },
  ];

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r bg-background transition-all duration-300",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-14 items-center border-b px-3 py-4">
        {!isCollapsed ? (
          <div className="flex items-center gap-2">
            <img
              src="/images/wiznet_logo.png"
              alt="Wiznet Logo"
              className="h-8 w-8 object-contain"
            />
            <span className="font-semibold text-sm">
              Customer Dashboard Management
            </span>
          </div>
        ) : (
          <div className="mx-auto">
            <img
              src="/images/wiznet_logo.png"
              alt="Wiznet Logo"
              className="h-8 w-8 object-contain"
            />
          </div>
        )}
      </div>
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid gap-1 px-2">
          {navItems.map((item) => (
            <NavItem
              key={item.href}
              icon={item.icon}
              label={item.label}
              href={item.href}
              isActive={location.pathname === item.href}
              isCollapsed={isCollapsed}
            />
          ))}
        </nav>
      </div>
      <div className="mt-auto border-t p-4">
        <div
          className={cn(
            "flex items-center",
            isCollapsed ? "flex-col gap-2" : "gap-3",
          )}
        >
          <Avatar>
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex flex-1 flex-col">
              <span className="text-sm font-medium">Admin User</span>
              <span className="text-xs text-muted-foreground">
                admin@isp.com
              </span>
            </div>
          )}
          {!isCollapsed && (
            <Button variant="ghost" size="icon" className="ml-auto">
              <Settings size={18} />
            </Button>
          )}
        </div>
      </div>
      <div className="border-t p-2">
        <Button
          variant="ghost"
          size="sm"
          className={cn("w-full justify-between", isCollapsed && "px-2")}
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {!isCollapsed && <span>Collapse</span>}
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
