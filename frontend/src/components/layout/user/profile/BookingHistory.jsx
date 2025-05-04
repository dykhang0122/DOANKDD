import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CalendarCheck,
  Clock,
  MapPin,
  User,
  Receipt,
  Printer,
  TicketCheck,
  AlertCircle,
  ArrowRight,
  Smartphone,
  Laptop,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";

const BookingHistory = () => {
  const bookings = [
    {
      id: "BK-0023",
      service: "Sửa chữa điện thoại",
      date: "15/04/2025",
      time: "10:00 - 11:00",
      status: "Hoàn thành",
      technician: "Kỹ thuật viên: Trần Văn B",
      address: "Chi nhánh: 123 Đường ABC, Quận 1, TP.HCM",
      total: "250,000 ₫",
      items: [
        { name: "Thay màn hình", price: "200,000 ₫" },
        { name: "Phí dịch vụ", price: "50,000 ₫" },
      ],
      rating: 5,
      device: "iPhone 12 Pro",
      issue: "Màn hình bị nứt",
      icon: Smartphone,
    },
    {
      id: "BK-0019",
      service: "Sửa chữa laptop",
      date: "22/03/2025",
      time: "14:00 - 16:00",
      status: "Hoàn thành",
      technician: "Kỹ thuật viên: Lê Thị C",
      address: "Chi nhánh: 456 Đường XYZ, Quận 3, TP.HCM",
      total: "450,000 ₫",
      items: [
        { name: "Thay bàn phím", price: "350,000 ₫" },
        { name: "Vệ sinh máy", price: "50,000 ₫" },
        { name: "Phí dịch vụ", price: "50,000 ₫" },
      ],
      rating: 4,
      device: "Dell XPS 13",
      issue: "Bàn phím hỏng",
      icon: Laptop,
    },
    {
      id: "BK-0015",
      service: "Sửa chữa máy tính",
      date: "05/03/2025",
      time: "09:00 - 10:30",
      status: "Đã hủy",
      technician: "",
      address: "Chi nhánh: 789 Đường MNO, Quận 7, TP.HCM",
      total: "",
      items: [],
      rating: 0,
      device: "HP Desktop",
      issue: "Không khởi động được",
      icon: Laptop,
    },
  ];

  return (
    <div className="container px-4 md:px-6 py-6 max-w-6xl mx-auto">
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Lịch sử đặt lịch của tôi</h1>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {bookings.length > 0 ? (
            bookings.map((booking, index) => (
              <Card
                key={index}
                className="overflow-hidden border rounded-xl shadow hover:shadow-md transition-shadow"
              >
                {/* Boarding Pass Style Header */}
                <div
                  className={`text-white px-6 py-4 flex justify-between items-center ${
                    booking.status === "Hoàn thành"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                >
                  <div>
                    <h2 className="text-xl font-bold">TECHMATE</h2>
                    <p className="text-xs font-medium opacity-75">
                      Vé sửa chữa #{booking.id}
                    </p>
                  </div>
                  <Badge
                    className={`${
                      booking.status === "Hoàn thành"
                        ? "bg-green-700"
                        : "bg-red-700"
                    } text-white font-bold`}
                  >
                    {booking.status}
                  </Badge>
                </div>

                {/* Boarding Pass Style Body */}
                <div className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Left Section */}
                    <div className="flex-1 p-6 border-r border-dashed relative">
                      <div className="flex flex-col space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <booking.icon
                              className={`${
                                booking.status === "Hoàn thành"
                                  ? "text-green-500 bg-green-50"
                                  : "text-red-500 bg-red-50"
                              } h-10 w-10 p-2 rounded-full`}
                            />
                            <div>
                              <p className="text-xs font-medium text-gray-500">
                                Dịch vụ
                              </p>
                              <p className="font-bold text-lg">
                                {booking.service}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-medium text-gray-500">
                              Mã đặt lịch
                            </p>
                            <p className="font-bold text-lg">{booking.id}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col">
                            <div className="flex items-start gap-3">
                              <CalendarCheck
                                className={`${
                                  booking.status === "Hoàn thành"
                                    ? "text-green-500"
                                    : "text-gray-500"
                                } h-5 w-5 mt-1`}
                              />
                              <div>
                                <p className="text-xs font-medium text-gray-500">
                                  Ngày thực hiện
                                </p>
                                <p className="font-bold">{booking.date}</p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col">
                            <div className="flex items-start gap-3">
                              <Clock
                                className={`${
                                  booking.status === "Hoàn thành"
                                    ? "text-green-500"
                                    : "text-gray-500"
                                } h-5 w-5 mt-1`}
                              />
                              <div>
                                <p className="text-xs font-medium text-gray-500">
                                  Thời gian
                                </p>
                                <p className="font-bold">{booking.time}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col">
                          <div className="flex items-start gap-3">
                            <MapPin
                              className={`${
                                booking.status === "Hoàn thành"
                                  ? "text-green-500"
                                  : "text-gray-500"
                              } h-5 w-5 mt-1`}
                            />
                            <div>
                              <p className="text-xs font-medium text-gray-500">
                                Địa điểm
                              </p>
                              <p className="font-bold">{booking.address}</p>
                            </div>
                          </div>
                        </div>

                        {booking.technician && (
                          <div className="flex flex-col">
                            <div className="flex items-start gap-3">
                              <User
                                className={`${
                                  booking.status === "Hoàn thành"
                                    ? "text-green-500"
                                    : "text-gray-500"
                                } h-5 w-5 mt-1`}
                              />
                              <div>
                                <p className="text-xs font-medium text-gray-500">
                                  Kỹ thuật viên
                                </p>
                                <p className="font-bold">
                                  {booking.technician}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {booking.rating > 0 && (
                          <div className="flex flex-col">
                            <p className="text-xs font-medium text-gray-500 mb-1">
                              Đánh giá
                            </p>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill={i < booking.rating ? "#FFD700" : "none"}
                                  stroke={
                                    i < booking.rating ? "#FFD700" : "#D1D5DB"
                                  }
                                  strokeWidth="2"
                                  className="mr-1"
                                >
                                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Circles for the ticket effect */}
                      <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 h-6 w-6 bg-gray-50 border border-gray-200 rounded-full" />
                    </div>

                    {/* Right Section */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Thiết bị
                          </p>
                          <p className="font-bold text-lg">{booking.device}</p>
                        </div>

                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Vấn đề
                          </p>
                          <p className="font-medium">{booking.issue}</p>
                        </div>

                        {booking.status === "Hoàn thành" &&
                          booking.items.length > 0 && (
                            <Collapsible className="mt-4">
                              <CollapsibleTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full flex justify-between items-center"
                                >
                                  <span>Chi tiết thanh toán</span>
                                  <Receipt className="h-4 w-4" />
                                </Button>
                              </CollapsibleTrigger>
                              <CollapsibleContent className="mt-4 space-y-2 bg-gray-50 p-4 rounded-md">
                                {booking.items.map((item, idx) => (
                                  <div
                                    key={idx}
                                    className="flex justify-between items-center py-1"
                                  >
                                    <p className="text-gray-700">{item.name}</p>
                                    <p className="font-medium">{item.price}</p>
                                  </div>
                                ))}
                                <Separator className="my-2" />
                                <div className="flex justify-between items-center pt-1">
                                  <p className="font-medium text-gray-700">
                                    Tổng thanh toán:
                                  </p>
                                  <p className="font-bold text-green-600 text-lg">
                                    {booking.total}
                                  </p>
                                </div>
                              </CollapsibleContent>
                            </Collapsible>
                          )}
                      </div>

                      <div className="flex flex-wrap justify-end gap-3 mt-6 pt-6 border-t">
                        {booking.status === "Hoàn thành" && (
                          <>
                            <Button variant="outline" className="flex gap-2">
                              <Printer className="h-4 w-4" />
                              Xuất hóa đơn
                            </Button>
                            <Button asChild className="flex gap-2">
                              <Link to="/datlich">
                                <TicketCheck className="h-4 w-4" />
                                Đặt lịch lại
                              </Link>
                            </Button>
                          </>
                        )}
                        {booking.status === "Đã hủy" && (
                          <Button variant="outline">Chi tiết</Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center bg-white rounded-xl shadow">
              <AlertCircle className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-xl font-medium text-gray-900">
                Chưa có lịch sử đặt lịch
              </h3>
              <p className="text-gray-500 mt-2 mb-6">
                Bạn chưa có lịch sử đặt lịch dịch vụ nào với TechMate
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingHistory;
