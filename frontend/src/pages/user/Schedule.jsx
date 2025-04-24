import Navbar from "@/components/layout/user/Navbar";
import Footer from "@/components/layout/user/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { cn } from "@/lib/utils";

const Schedule = () => {
  const [date, setDate] = useState();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Schedule Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Thông tin đặt lịch
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Họ và tên</Label>
                <Input id="fullName" placeholder="Nhập họ và tên của bạn" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Số điện thoại</Label>
                <Input id="phone" placeholder="Nhập số điện thoại của bạn" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Nhập địa chỉ email của bạn"
                />
              </div>

              <div className="space-y-2">
                <Label>Chọn dịch vụ</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn dịch vụ cần sửa chữa" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="phone">Sửa chữa điện thoại</SelectItem>
                    <SelectItem value="laptop">Sửa chữa laptop</SelectItem>
                    <SelectItem value="computer">Sửa chữa máy tính</SelectItem>
                    <SelectItem value="electronics">
                      Sửa chữa thiết bị điện tử
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Chọn ngày</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? (
                        format(date, "dd/MM/yyyy")
                      ) : (
                        <span>Chọn ngày</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>Chọn giờ</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn giờ đặt lịch" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9:00">9:00 - 10:00</SelectItem>
                    <SelectItem value="10:00">10:00 - 11:00</SelectItem>
                    <SelectItem value="11:00">11:00 - 12:00</SelectItem>
                    <SelectItem value="13:00">13:00 - 14:00</SelectItem>
                    <SelectItem value="14:00">14:00 - 15:00</SelectItem>
                    <SelectItem value="15:00">15:00 - 16:00</SelectItem>
                    <SelectItem value="16:00">16:00 - 17:00</SelectItem>
                    <SelectItem value="17:00">17:00 - 18:00</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mb-6">
              <Label htmlFor="problem">Mô tả vấn đề của thiết bị</Label>
              <Textarea
                id="problem"
                placeholder="Mô tả chi tiết vấn đề của thiết bị cần sửa chữa"
                className="h-32 mt-2"
              />
            </div>

            <div className="mb-6">
              <Label htmlFor="address">
                Địa chỉ (nếu yêu cầu dịch vụ tại nhà)
              </Label>
              <Textarea
                id="address"
                placeholder="Nhập địa chỉ của bạn nếu muốn sử dụng dịch vụ tại nhà"
                className="mt-2"
              />
            </div>

            <Button className="w-full bg-techmate-purple hover:bg-techmate-purpleDark">
              Đặt lịch ngay
            </Button>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-2 text-center">
            Quy trình sửa chữa
          </h2>
          <div className="w-24 h-1 bg-techmate-purple mx-auto mb-10"></div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-techmate-purple text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Đặt lịch</h3>
              <p className="text-gray-600">
                Đặt lịch nhanh chóng qua website hoặc gọi điện trực tiếp.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-techmate-purple text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Kiểm tra & Báo giá</h3>
              <p className="text-gray-600">
                Kỹ thuật viên kiểm tra thiết bị và báo giá chi tiết.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-techmate-purple text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Sửa chữa</h3>
              <p className="text-gray-600">
                Tiến hành sửa chữa với linh kiện chính hãng.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-techmate-purple text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Bàn giao & Bảo hành
              </h3>
              <p className="text-gray-600">
                Giao thiết bị và cung cấp chính sách bảo hành.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Schedule;
