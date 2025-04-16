import { cn } from "@/lib/utils";
import { NavLink } from "react-router-dom";
import {
  Home,
  LogIn,
  UserPlus,
  Type,
  Palette,
  Box,
  File,
  FileQuestion,
  ChevronDown,
} from "lucide-react";

const navigationGroups = [
  {
    title: "Navigation",
    items: [
      {
        title: "Dashboard",
        icon: Home,
        href: "/admin",
      },
    ],
  },
  {
    title: "Authentication",
    items: [
      {
        title: "Login",
        icon: LogIn,
        href: "/admin/login",
      },
      {
        title: "Register",
        icon: UserPlus,
        href: "/admin/register",
      },
    ],
  },
  {
    title: "Utilities",
    items: [
      {
        title: "Typography",
        icon: Type,
        href: "/admin/typography",
      },
      {
        title: "Color",
        icon: Palette,
        href: "/admin/color",
      },
      {
        title: "Shadow",
        icon: Box,
        href: "/admin/shadow",
      },
    ],
  },
  {
    title: "Support",
    items: [
      {
        title: "Sample Page",
        icon: File,
        href: "/admin/sample",
      },
      {
        title: "Documentation",
        icon: FileQuestion,
        href: "/admin/documentation",
      },
      {
        title: "Nhận xét",
        icon: FileQuestion,
        href: "/admin/review",
      },
    ],
  },
];

export function Sidebar({ collapsed }) {
  return (
    <div
      className={cn(
        "h-screen bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="p-4 flex items-center gap-2">
        <div className="flex items-center justify-center w-8 h-8">
          <div className="w-6 h-6 bg-blue-500 rounded relative">
            <div
              className="absolute inset-0 bg-white"
              style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
            ></div>
          </div>
        </div>
        {!collapsed && (
          <h1 className="text-lg font-semibold text-gray-800">TechMate</h1>
        )}
      </div>

      <div className="flex flex-col flex-1 overflow-y-auto">
        {navigationGroups.map((group) => (
          <div key={group.title} className="mb-4">
            {!collapsed && (
              <div className="px-4 py-2">
                <p className="text-xs font-medium text-gray-500">
                  {group.title}
                </p>
              </div>
            )}
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.title}
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md mx-2 transition-colors duration-150",
                      isActive && "bg-blue-50 text-blue-600 font-medium"
                    )
                  }
                  end={item.href === "/admin"}
                >
                  <item.icon
                    className={cn("h-5 w-5", collapsed ? "mx-auto" : "mr-3")}
                  />
                  {!collapsed && <span className="text-sm">{item.title}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
            <FileQuestion className="w-4 h-4 text-blue-600" />
          </div>
          {!collapsed && (
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-gray-900">
                  Documentation
                </p>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </div>
              <p className="text-xs text-gray-500">v1.0.0</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
