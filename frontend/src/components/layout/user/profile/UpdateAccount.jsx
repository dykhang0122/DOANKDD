import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { User, Mail, Phone, MapPin, Upload } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const UpdateAccount = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: "K To Mis",
    email: "ktomisAdmin@techmate.com",
    phone: "0355355953",
    address: "123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP.Hồ Chí Minh",
    bio: `Xin chào! Tôi là quản trị viên hệ thống với nhiều năm kinh nghiệm trong lĩnh vực phát triển và vận hành các nền tảng web. 
Với tinh thần trách nhiệm cao và tư duy giải quyết vấn đề hiệu quả, tôi luôn nỗ lực đảm bảo hệ thống hoạt động ổn định, an toàn và thân thiện với người dùng.

Ngoài công việc, tôi yêu thích công nghệ mới, đặc biệt là trí tuệ nhân tạo và các giải pháp tối ưu trải nghiệm người dùng.`,
  });
  const [avatar, setAvatar] = useState(
    "/lovable-uploads/09628c96-0e5e-407c-bb3e-232443b46607.png"
  );

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);

      setTimeout(() => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setAvatar(event.target.result);
          }
        };
        reader.readAsDataURL(file);
        setIsUploading(false);
      }, 1000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Cập nhật thông tin tài khoản thành công!");
  };

  return (
    <div className="container mx-auto py-8 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8">Cập nhật tài khoản</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Avatar Upload */}
          <div className="lg:col-span-1">
            <Card className="shadow-md">
              <CardContent className="p-6">
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <Avatar className="h-40 w-40">
                      <AvatarImage
                        src={avatar}
                        alt="Avatar"
                        className="object-cover"
                      />
                      <AvatarFallback className="text-2xl">
                        {formData.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>

                    {isUploading && (
                      <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
                      </div>
                    )}
                  </div>

                  <Label htmlFor="avatar-upload" className="cursor-pointer">
                    <div className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md transition-colors">
                      <Upload size={16} />
                      <span>Tải ảnh lên</span>
                    </div>
                    <Input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                  </Label>

                  <p className="text-sm text-gray-500 mt-3 text-center">
                    Cho phép các định dạng: JPG, PNG hoặc GIF. Kích thước tối đa
                    2MB.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Form Fields */}
          <div className="lg:col-span-2">
            <Card className="shadow-md mb-8">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-6">
                  Thông tin cá nhân
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <User size={18} className="text-gray-500" />
                      <Label htmlFor="name" className="font-medium">
                        Họ và tên
                      </Label>
                    </div>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone size={18} className="text-gray-500" />
                      <Label htmlFor="phone" className="font-medium">
                        Số điện thoại
                      </Label>
                    </div>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail size={18} className="text-gray-500" />
                      <Label htmlFor="email" className="font-medium">
                        Email
                      </Label>
                    </div>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-gray-500" />
                      <Label htmlFor="address" className="font-medium">
                        Địa chỉ
                      </Label>
                    </div>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

export default UpdateAccount;
