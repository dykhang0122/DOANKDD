import React, { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";

const ProfileAdmin = () => {
  const [user, setUser] = useState({
    firstName: "K To",
    lastName: "Mis",
    email: "ktomisAdmin2@bus.com",
    phoneNumber: "098765555",
    address: "Việt Nam",
    bio: "Tôi là Admin hệ thống, chịu trách nhiệm hỗ trợ kỹ thuật và vận hành hệ thống.",
  });

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <Tabs defaultValue="info" className="space-y-4">
        {/* Tabs Nav */}
        <TabsList>
          <TabsTrigger value="info">Thông tin cá nhân</TabsTrigger>
          <TabsTrigger value="edit">Chỉnh sửa thông tin</TabsTrigger>
          <TabsTrigger value="password">Đổi mật khẩu</TabsTrigger>
        </TabsList>

        {/* Thông tin cá nhân */}
        <TabsContent value="info">
          <div className="grid grid-cols-3 gap-6">
            <Card className="col-span-1 text-center py-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold">
                🧑
              </div>
              <h3 className="mt-4 font-semibold text-lg">
                {user.firstName} {user.lastName}
              </h3>
              <p className="text-sm text-muted-foreground">Admin</p>
              <div className="mt-4 space-y-1 text-sm text-gray-700">
                <p>{user.email}</p>
                <p>{user.phoneNumber}</p>
                <p>{user.address}</p>
              </div>
            </Card>

            <div className="col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <h4 className="font-semibold text-md">Giới thiệu</h4>
                </CardHeader>
                <CardContent>
                  <p>{user.bio}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h4 className="font-semibold text-md">Thông tin cá nhân</h4>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                  <div>
                    <p className="text-muted-foreground">Họ và tên</p>
                    <p>
                      {user.firstName} {user.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Số điện thoại</p>
                    <p>{user.phoneNumber}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p>{user.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Địa chỉ</p>
                    <p>{user.address}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Chỉnh sửa thông tin */}
        <TabsContent value="edit">
          <Card>
            <CardHeader>
              <h4 className="font-semibold text-md">
                Cập nhật thông tin cá nhân
              </h4>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-6 items-center">
                <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold">
                  🧑
                </div>
                <div>
                  <Label>Tải ảnh lên</Label>
                  <Input type="file" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Họ và tên</Label>
                  <Input defaultValue={`${user.firstName} ${user.lastName}`} />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={user.email} readOnly />
                  <p className="text-xs text-muted-foreground mt-1">
                    Email này sẽ được dùng làm tên đăng nhập của bạn
                  </p>
                </div>
                <div>
                  <Label>Số điện thoại</Label>
                  <Input defaultValue={user.phoneNumber} />
                </div>
                <div>
                  <Label>Địa chỉ</Label>
                  <Input defaultValue={user.address} />
                </div>
              </div>

              <Button className="mt-4">Cập nhật thông tin</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Đổi mật khẩu */}
        <TabsContent value="password">
          <Card>
            <CardHeader>
              <h4 className="font-semibold text-md">Đổi mật khẩu</h4>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label>Mật khẩu hiện tại</Label>
                  <div className="relative">
                    <Input type={showPassword ? "text" : "password"} />
                    <span
                      className="absolute right-3 top-2 cursor-pointer"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </span>
                  </div>
                </div>

                <div>
                  <Label>Mật khẩu mới</Label>
                  <Input type="password" />
                </div>

                <div>
                  <Label>Xác nhận mật khẩu</Label>
                  <Input type="password" />
                </div>

                <Button className="mt-2">Cập nhật mật khẩu</Button>
              </div>

              <div className="text-sm text-gray-700 mt-2">
                <h5 className="font-semibold mb-2">
                  Mật khẩu mới cần đảm bảo:
                </h5>
                <ul className="list-disc list-inside space-y-1">
                  <li>Ít nhất 8 ký tự</li>
                  <li>Ít nhất 1 chữ thường (a-z)</li>
                  <li>Ít nhất 1 chữ hoa (A-Z)</li>
                  <li>Ít nhất 1 số (0-9)</li>
                  <li>Ít nhất 1 ký tự đặc biệt</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfileAdmin;
