import {
  Home,
  Users,
  MessageCircle,
  Settings,
  HelpCircle,
  BarChart3,
  Phone,
  Mail,
  LogOut,
  Settings2,
  ShoppingBag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import LogoutConfirmDialog from "../dialog/LogoutConfirmDialog";
import { clearAuth } from "@/lib/authStorage";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe } from "@/services/authService";
import { getAccessToken } from "@/lib/authStorage";
import { getUnresolvedAppointmentsCount } from "@/services/appontmentService";

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem = ({
  icon: Icon,
  label,
  active,
  onClick,
}: SidebarItemProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-md w-full text-left transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "hover:bg-muted text-muted-foreground hover:text-foreground"
      )}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );
};

interface SidebarProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
}

const Sidebar = ({ activeItem, setActiveItem }: SidebarProps) => {
  const navigate = useNavigate();
  const [isLogoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data, isPending } = useQuery({
    queryKey: ["employeeInfo"],
    queryFn: getMe,
    enabled: !!getAccessToken(),
  });
  const employeeInfo = data?.data;

  const { data: unresolvedCountData } = useQuery({
    queryKey: ["unresolvedAppointmentsCount"],
    queryFn: getUnresolvedAppointmentsCount,
    refetchInterval: 10000, // cập nhật tự động mỗi 10 giây
    enabled: !!getAccessToken(),
  });
  const unresolvedCount = unresolvedCountData?.count || 0;

  const menuItems = [
    { id: "dashboard", label: "Trang chủ", icon: Home },
    {
      id: "unresolved-orders",
      label: `Đơn cần xử lý${
        unresolvedCount > 0 ? ` (${unresolvedCount})` : ""
      }`,
      icon: ShoppingBag,
    },

    { id: "customers", label: "Khách hàng", icon: Users },
    { id: "conversations", label: "Hội thoại", icon: MessageCircle },
    { id: "calls", label: "Cuộc gọi", icon: Phone },
    { id: "emails", label: "Email", icon: Mail },
    { id: "analytics", label: "Thống kê", icon: BarChart3 },
    { id: "settings", label: "Cài đặt", icon: Settings },
    { id: "help", label: "Trợ giúp", icon: HelpCircle },
  ];

  const handleLogout = () => {
    clearAuth();
    queryClient.clear();
    navigate("/login");
  };

  return (
    <div className="w-64 h-full border-r bg-card px-4 py-6 flex flex-col">
      <div className="mb-8 px-3">
        <h1 className="text-xl font-bold text-primary">
          Take<span className="text-blue-300">Mate</span>
        </h1>
        <p className="text-sm text-muted-foreground">Cổng hỗ trợ khách hàng</p>
      </div>

      <div className="space-y-1">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={activeItem === item.id}
            onClick={() => setActiveItem(item.id)}
          />
        ))}
      </div>

      <div className="mt-auto pt-6 border-t group relative">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors group-hover:bg-muted">
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium transition-transform group-hover:scale-105">
            {employeeInfo?.avatar_url ? (
              <img
                src={employeeInfo.avatar_url}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              employeeInfo?.lastName?.charAt(0).toUpperCase() || "?"
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground group-hover:text-primary">
              {employeeInfo?.fullName || "Loading..."}
            </p>
            <p className="text-xs font-medium text-green-500">Online</p>
          </div>
        </div>

        {/* Dropdown menu */}
        <div
          className="absolute bottom-14 left-3 w-48 bg-popover border rounded-md shadow-md 
             opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 
             transition-all duration-200 pointer-events-none group-hover:pointer-events-auto z-50"
        >
          <button
            className="w-full flex items-center gap-2 text-left px-4 py-2 hover:bg-muted text-sm transition-colors font-medium"
            onClick={() => alert("Edit Account clicked")}
          >
            <Settings2 size={16} />
            Edit Account
          </button>
          <button
            className="w-full flex items-center gap-2 text-left px-4 py-2 text-red-500 hover:bg-muted text-sm transition-colors font-medium"
            onClick={() => setLogoutDialogOpen(true)}
          >
            <LogOut size={16} className="text-red-500" />
            Logout
          </button>
        </div>
        <LogoutConfirmDialog
          open={isLogoutDialogOpen}
          onOpenChange={setLogoutDialogOpen}
          onConfirm={handleLogout}
        />
      </div>
    </div>
  );
};

export default Sidebar;
