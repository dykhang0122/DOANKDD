import React, { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import userEntity from "@/hooks/useEntityList";
import adminService from "@/services/adminService";
import { toast } from "@/hooks/use-toast";
import { getMe } from "@/services/authService";
import { getAccessToken } from "@/lib/authStorage";

const ProfileAdmin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { data, isLoading, refetch } = userEntity("adminInfo", getMe, {
    enabled: !!getAccessToken(),
  });

  const adminInfo = data?.data;
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    address: "",
  });

  useEffect(() => {
    if (adminInfo) {
      setFormData({
        firstName: adminInfo.firstName,
        lastName: adminInfo.lastName,
        phoneNumber: adminInfo.phoneNumber,
        address: adminInfo.address,
      });
    }
  }, [adminInfo]);

  const handleUpdateAdmin = async () => {
    console.log("formData:", formData);
    console.log("adminId:", adminInfo?._id); // <- kiểm tra chỗ này

    try {
      await adminService.updateAdmin(adminInfo._id, {
        ...formData,
      });

      await refetch();

      toast({
        title: "Cập nhật thành công",
        description: "Thông tin cá nhân đã được cập nhật.",
        variant: "success",
      });
    } catch (error) {
      console.error("Lỗi cập nhật:", error);
      toast({
        title: "Cập nhật thất bại",
        description: error?.response?.data?.message || error.message,
        variant: "destructive",
      });
    }
  };

  const handleChangePassword = async () => {
    const mapError = (msg) => {
      if (msg === "Missing old or new password")
        return "Thiếu mật khẩu cũ hoặc mới.";
      if (msg === "Old password is incorrect") return "Mật khẩu cũ không đúng.";
      return msg;
    };

    if (!oldPassword || !newPassword || !confirmPassword) {
      toast({
        title: "Cập nhật mật khẩu thất bại",
        description: "Vui lòng nhập đầy đủ thông tin.",
        variant: "destructive",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({
        title: "Cập nhật mật khẩu thất bại",
        description: "Mật khẩu mới và xác nhận mật khẩu không khớp.",
        variant: "destructive",
      });
      return;
    }

    try {
      console.log("current:", oldPassword);
      console.log("new:", newPassword);
      console.log("confirm:", confirmPassword);
      console.log("adminId:", adminInfo?._id); // <- kiểm tra chỗ này
      await adminService.changePassword(adminInfo._id, {
        oldPassword,
        newPassword,
      });

      toast({
        title: "Cập nhật mật khẩu thành công",
        description: "Mật khẩu đã được cập nhật.",
        variant: "success",
      });

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Lỗi cập nhật mật khẩu:", error);
      toast({
        title: "Cập nhật mật khẩu thất bại",
        description: mapError(error?.response?.data?.message || error.message),
        variant: "destructive",
      });
    }
  };

  return (
    <div className="mx-auto mt-10 min-h-[calc(100vh-120px)]">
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
              <div className="mx-auto w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold"></div>
              {isLoading ? (
                <div>Đang tải thông tin...</div>
              ) : (
                <>
                  <h3 className="mt-4 font-semibold text-lg">
                    {adminInfo.firstName} {adminInfo.lastName}
                  </h3>
                  <p className="text-sm text-muted-foreground">Admin</p>
                  <div className="mt-4 space-y-1 text-sm text-gray-700">
                    <p>{adminInfo?.email}</p>
                    <p>{adminInfo?.phoneNumber}</p>
                    <p>{adminInfo?.address}</p>
                  </div>
                </>
              )}
            </Card>

            <div className="col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <h4 className="font-semibold text-md">Giới thiệu</h4>
                </CardHeader>
                <CardContent>
                  <p>
                    Xin chào! Tôi là quản trị viên hệ thống với nhiều năm kinh
                    nghiệm trong lĩnh vực phát triển và vận hành các nền tảng
                    web. Với tinh thần trách nhiệm cao và tư duy giải quyết vấn
                    đề hiệu quả, tôi luôn nỗ lực đảm bảo hệ thống hoạt động ổn
                    định, an toàn và thân thiện với người dùng.
                  </p>
                  <p className="mt-2">
                    Ngoài công việc, tôi yêu thích công nghệ mới, đặc biệt là
                    trí tuệ nhân tạo và các giải pháp tối ưu trải nghiệm người
                    dùng.
                  </p>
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
                      {adminInfo?.firstName} {adminInfo?.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Số điện thoại</p>
                    <p>{adminInfo?.phoneNumber}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p>{adminInfo?.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Địa chỉ</p>
                    <p>{adminInfo?.address}</p>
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
                  <Label>Họ</Label>
                  <Input
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Tên</Label>
                  <Input
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={adminInfo?.email} readOnly />
                  <p className="text-xs text-muted-foreground mt-1">
                    Email này sẽ được dùng làm tên đăng nhập của bạn
                  </p>
                </div>
                <div>
                  <Label>Số điện thoại</Label>
                  <Input
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, phoneNumber: e.target.value })
                    }
                  />
                </div>
                <div className="col-span-2">
                  <Label>Địa chỉ</Label>
                  <Input
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button className="mt-4" onClick={handleUpdateAdmin}>
                Cập nhật thông tin
              </Button>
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
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                    />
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
                  <div className="relative">
                    <Input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <span
                      className="absolute right-3 top-2 cursor-pointer"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </span>
                  </div>
                </div>

                <div>
                  <Label>Xác nhận mật khẩu</Label>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <span
                      className="absolute right-3 top-2 cursor-pointer"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </span>
                  </div>
                </div>

                <div className="mt-8" style={{ marginTop: "32px" }}>
                  <Button className="w-full" onClick={handleChangePassword}>
                    Cập nhật mật khẩu
                  </Button>
                </div>
              </div>

              <div className="text-sm text-gray-700">
                <h5 className="font-semibold mb-4">
                  Mật khẩu mới cần đảm bảo:
                </h5>
                <div className="divide-y divide-gray-200 border-y rounded-md overflow-hidden text-sm text-gray-700">
                  <div className="px-5 py-4">Ít nhất 8 ký tự</div>
                  <div className="px-5 py-4">Ít nhất 1 chữ thường (a-z)</div>
                  <div className="px-5 py-4">Ít nhất 1 chữ hoa (A-Z)</div>
                  <div className="px-5 py-4">Ít nhất 1 số (0-9)</div>
                  <div className="px-5 py-4">Ít nhất 1 ký tự đặc biệt</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfileAdmin;
