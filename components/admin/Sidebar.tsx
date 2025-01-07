"use client";

import { cn } from "@/lib/utils";
import { BiMath } from "react-icons/bi";
import { LuWholeWord } from "react-icons/lu";
import { FaPaw } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { IoIosArrowBack } from "react-icons/io";
import { IoMdLogOut } from "react-icons/io";
import { FiSettings } from "react-icons/fi";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { useState, useEffect } from "react";

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const menuItems = [
    {
      title: "Math Quiz Management",
      icon: BiMath,
      href: "/admin/dashboard/math-management",
    },
    {
      title: "AR Animal Management",
      icon: FaPaw,
      href: "/admin/dashboard/ar-management",
    },
    {
      title: "Word Practice Management",
      icon: LuWholeWord,
      href: "/admin/dashboard/word-management",
    },
    {
      title: "User Management",
      icon: FiUsers,
      href: "/admin/dashboard/user-management",
    },
  ];

  const bottomMenuItems = [
    {
      title: "Settings",
      icon: FiSettings,
      href: "/admin/dashboard/settings",
    }
  ];

  if (!mounted) return null;

  const NavItem = ({ item, isBottom = false }: { item: typeof menuItems[0], isBottom?: boolean }) => {
    const isActive = pathname === item.href;
    
    return (
      <Button
        variant="ghost"
        className={cn(
          "w-full justify-start gap-4 text-left h-16 relative group transition-all duration-200",
          isActive 
            ? "bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] text-white" 
            : "hover:bg-gradient-to-r hover:from-pink-50 hover:to-white text-gray-600",
          isCollapsed ? "px-4" : "px-4",
          !isBottom && "mb-1"
        )}
        onClick={() => router.push(item.href)}
      >
        <div className="flex items-center justify-center min-w-[2rem] min-h-[2rem] [&_svg]:!w-[1.5rem] [&_svg]:!h-[1.5rem]">
          <item.icon className={
            `transition-all duration-300 ${isActive ? "" : "text-[var(--sec-bg)]"}`
          } />
        </div>
        <span className={cn(
          "text-sm font-semibold text-slate-500 transition-all duration-300",
          isCollapsed ? "opacity-0 w-0" : "opacity-100"
        )}>
          {item.title}
        </span>
        {isActive && !isCollapsed && (
          <div className="absolute left-0 top-0 h-full w-1 bg-[var(--button-1)] rounded-r" />
        )}
      </Button>
    );
  };

  return (
    <div className="fixed top-0 left-0 h-screen z-40">
      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className={cn(
            "absolute top-1/2 -translate-y-1/2 z-50 transition-all duration-300 h-20 w-8 rounded-full shadow-md bg-white hover:bg-pink-50 group",
            isCollapsed ? "left-2 opacity-50 hover:opacity-100" : "left-[280px]",
            "hover:!rounded-r-full" 
          )}
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-full opacity-0 group-hover:opacity-20 transition-all duration-300" />
        <IoIosArrowBack className={cn(
          "h-6 w-6 transition-transform duration-300 text-[var(--sec-bg)]",
          isCollapsed && "rotate-180"
        )} />
      </Button>

      {/* Sidebar Content */}
      <div
        className={cn(
          "absolute top-0 left-0 flex h-full flex-col bg-gradient-to-b from-white via-white to-pink-50/30 text-gray-700 border-r shadow-lg transition-all duration-300 ease-in-out",
          isCollapsed ? "-translate-x-full" : "translate-x-0 w-72",
          className
        )}
      >
        <div className="flex flex-1 flex-col justify-between pt-[100px]">
          <nav className="space-y-1 px-3">
            <div className="mb-4 border-b border-pink-100 pb-4">
              <h2 className="px-4 text-xs font-semibold text-[var(--sec-bg)] uppercase tracking-wider">
                Admin Dashboard
              </h2>
            </div>
            {menuItems.map((item) => (
              <NavItem key={item.href} item={item} />
            ))}
          </nav>

          <div className="border-t border-pink-100 pt-4 px-3 space-y-1 pb-4">
            {bottomMenuItems.map((item) => (
              <NavItem key={item.href} item={item} isBottom />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 