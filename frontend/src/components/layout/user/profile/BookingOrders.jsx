import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CalendarCheck,
  Clock,
  MapPin,
  User,
  AlertCircle,
  Smartphone,
  Laptop,
} from "lucide-react";
import { Link } from "react-router-dom";

const BookingOrders = () => {
  const bookings = [
    {
      id: "BK-001",
      service: "Sửa chữa điện thoại",
      date: "25/05/2025",
      time: "10:00 - 11:00",
      status: "Đã xác nhận",
      technician: "Kỹ thuật viên: Trần Văn B",
      address: "Chi nhánh: 123 Đường ABC, Quận 1, TP.HCM",
      device: "iPhone 13 Pro",
      issue: "Màn hình bị nứt",
      icon: Smartphone,
    },
    {
      id: "BK-002",
      service: "Sửa chữa laptop",
      date: "27/05/2025",
      time: "14:00 - 15:00",
      status: "Chờ xác nhận",
      technician: "",
      address: "Chi nhánh: 456 Đường XYZ, Quận 3, TP.HCM",
      device: "Dell XPS 15",
      issue: "Không lên nguồn",
      icon: Laptop,
    },
  ];

  return (
    <div className="container px-4 md:px-6 py-6 max-w-6xl mx-auto">
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Đơn đặt lịch của tôi</h1>
          <Button asChild>
            <Link to="/user/booking">Đặt lịch mới</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {bookings.length > 0 ? (
            bookings.map((booking, index) => (
              <Card
                key={index}
                className="overflow-hidden border rounded-xl shadow hover:shadow-md transition-shadow"
              >
                <div className="bg-techmate-purple text-white px-6 py-4 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold">TECHMATE</h2>
                    <p className="text-xs font-medium opacity-75">
                      Phiếu đặt lịch sửa chữa
                    </p>
                  </div>
                  <Badge
                    className={`${
                      booking.status === "Đã xác nhận"
                        ? "bg-green-500"
                        : "bg-yellow-500"
                    } text-white font-bold`}
                  >
                    {booking.status}
                  </Badge>
                </div>

                <div className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Left */}
                    <div className="flex-1 p-6 border-r border-dashed relative">
                      <div className="flex flex-col space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <booking.icon className="text-techmate-purple h-10 w-10 p-2 bg-purple-50 rounded-full" />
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
                          <div className="flex items-start gap-3">
                            <CalendarCheck className="text-techmate-purple h-5 w-5 mt-1" />
                            <div>
                              <p className="text-xs font-medium text-gray-500">
                                Ngày đặt lịch
                              </p>
                              <p className="font-bold">{booking.date}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Clock className="text-techmate-purple h-5 w-5 mt-1" />
                            <div>
                              <p className="text-xs font-medium text-gray-500">
                                Thời gian
                              </p>
                              <p className="font-bold">{booking.time}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin className="text-techmate-purple h-5 w-5 mt-1" />
                          <div>
                            <p className="text-xs font-medium text-gray-500">
                              Địa điểm
                            </p>
                            <p className="font-bold">{booking.address}</p>
                          </div>
                        </div>

                        {booking.technician && (
                          <div className="flex items-start gap-3">
                            <User className="text-techmate-purple h-5 w-5 mt-1" />
                            <div>
                              <p className="text-xs font-medium text-gray-500">
                                Kỹ thuật viên
                              </p>
                              <p className="font-bold">{booking.technician}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Ticket circle */}
                      <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 h-6 w-6 bg-gray-50 border border-gray-200 rounded-full" />
                    </div>

                    {/* Right */}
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
                      </div>

                      <div className="flex flex-wrap justify-end gap-3 mt-6 pt-6 border-t">
                        <Button variant="outline">Chi tiết</Button>
                        <Button variant="destructive">Hủy đặt lịch</Button>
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
                Chưa có đơn đặt lịch nào
              </h3>
              <p className="text-gray-500 mt-2 mb-6">
                Bạn chưa đặt lịch dịch vụ nào với TechMate
              </p>
              <Button asChild>
                <Link to="/datlich">Đặt lịch ngay</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingOrders;
