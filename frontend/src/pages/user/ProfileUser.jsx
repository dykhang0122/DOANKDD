import { useState } from "react";
import { User, UserCog, CalendarDays, History, Key, Dice1 } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import Navbar from "@/components/layout/user/Navbar";
import Footer from "@/components/layout/user/Footer";
import "@/styles/profileOverride.scss";

import AccountInfo from "@/components/layout/user/profile/AccountInfo";
// import UpdateAccount from "@/components/profile/UpdateAccount";
// import BookingOrders from "@/components/profile/BookingOrders";
// import BookingHistory from "@/components/profile/BookingHistory";
// import ChangePassword from "@/components/profile/ChangePassword";

const Profile = () => {
  const [activeSection, setActiveSection] = useState("account-info");

  const menuItems = [
    {
      id: "account-info",
      title: "Thông tin tài khoản",
      icon: User,
    },
    {
      id: "update-account",
      title: "Cập nhật tài khoản",
      icon: UserCog,
    },
    {
      id: "booking-orders",
      title: "Đơn đặt lịch",
      icon: CalendarDays,
    },
    {
      id: "booking-history",
      title: "Lịch sử đặt lịch",
      icon: History,
    },
    {
      id: "change-password",
      title: "Đổi mật khẩu",
      icon: Key,
    },
  ];

  const renderContent = () => {
    // switch (activeSection) {
    //   case "account-info":
    //     return <AccountInfo />;
    //   case "update-account":
    //     return <UpdateAccount />;
    //   case "booking-orders":
    //     return <BookingOrders />;
    //   case "booking-history":
    //     return <BookingHistory />;
    //   case "change-password":
    //     return <ChangePassword />;
    //   default:
    //     return <AccountInfo />;
    // }
    return <AccountInfo />;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {/* Nội dung chính */}
      <div className="flex flex-1 bg-gray-50">
        <SidebarProvider>
          <Sidebar className="border-r sticky top-16">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Quản lý tài khoản</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {menuItems.map((item) => (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          onClick={() => setActiveSection(item.id)}
                          className={`w-full flex items-center gap-3 px-4 py-2 ${
                            activeSection === item.id
                              ? "bg-blue-50 text-blue-600"
                              : ""
                          }`}
                        >
                          <item.icon className="h-5 w-5" />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main className="flex-1 p-6">{renderContent()}</main>
        </SidebarProvider>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Profile;
