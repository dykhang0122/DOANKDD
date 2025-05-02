import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Phone,
  MapPin,
  Edit,
  User as UserIcon,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const AccountInfo = () => {
  const userInfo = {
    name: "K To Mis",
    role: "Admin",
    email: "ktomisAdmin@techmate.com",
    phone: "0355355953",
    joinDate: "01/01/2024",
    avatar: "/lovable-uploads/09628c96-0e5e-407c-bb3e-232443b46607.png",
    address: "123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP.Hồ Chí Minh",
    bio: `Xin chào, K To Mis! Cảm ơn bạn đã đồng hành cùng TechMate.`,
  };

  return (
    <div className="container mx-auto py-8 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8">Thông tin tài khoản</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1">
          <Card className="shadow-md overflow-hidden">
            <div className="p-8 flex flex-col items-center">
              <Avatar className="h-40 w-40 mb-4">
                <AvatarImage
                  src={userInfo.avatar}
                  alt={userInfo.name}
                  className="object-cover"
                />
                <AvatarFallback className="text-2xl">
                  {userInfo.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold">{userInfo.name}</h2>
              <p className="text-gray-500 mb-4">{userInfo.role}</p>

              <div className="w-full space-y-4 mt-2">
                <div className="flex items-center gap-3">
                  <Mail className="text-gray-500" size={18} />
                  <span className="text-sm text-gray-700">
                    {userInfo.email}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-gray-500" size={18} />
                  <span className="text-sm text-gray-700">
                    {userInfo.phone}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="text-gray-500 mt-1" size={18} />
                  <span className="text-sm text-gray-700">
                    {userInfo.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CalendarDays className="text-gray-500" size={18} />
                  <span className="text-sm text-gray-700">
                    Tham gia: {userInfo.joinDate}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2">
          <Card className="shadow-md mb-8">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Giới thiệu</h2>
              <p className="text-gray-700 whitespace-pre-line">
                {userInfo.bio}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Thông tin cá nhân</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-6">
                {/* Họ và tên */}
                <div className="flex items-center gap-3">
                  <UserIcon className="text-gray-500" size={18} />
                  <div>
                    <h3 className="text-sm text-gray-500 mb-1">Họ và tên</h3>
                    <p className="font-medium">{userInfo.name}</p>
                  </div>
                </div>

                {/* Số điện thoại */}
                <div className="flex items-center gap-3">
                  <Phone className="text-gray-500" size={18} />
                  <div>
                    <h3 className="text-sm text-gray-500 mb-1">
                      Số điện thoại
                    </h3>
                    <p className="font-medium">{userInfo.phone}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3">
                  <Mail className="text-gray-500" size={18} />
                  <div>
                    <h3 className="text-sm text-gray-500 mb-1">Email</h3>
                    <p className="font-medium">{userInfo.email}</p>
                  </div>
                </div>

                {/* Ngày tạo tài khoản */}
                <div className="flex items-center gap-3">
                  <CalendarDays className="text-gray-500" size={18} />
                  <div>
                    <h3 className="text-sm text-gray-500 mb-1">
                      Ngày tạo tài khoản
                    </h3>
                    <p className="font-medium">{userInfo.joinDate}</p>
                  </div>
                </div>

                {/* Địa chỉ */}
                <div className="flex items-start gap-3 md:col-span-2">
                  <MapPin className="text-gray-500 mt-1" size={18} />
                  <div>
                    <h3 className="text-sm text-gray-500 mb-1">Địa chỉ</h3>
                    <p className="font-medium">{userInfo.address}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AccountInfo;
