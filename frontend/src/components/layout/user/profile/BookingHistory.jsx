import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CalendarCheck,
  Clock,
  User,
  Receipt,
  Printer,
  TicketCheck,
  AlertCircle,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";

const BookingHistory = () => {
  const bookings = [
    {
      id: "BK-0023",
      service: "Sửa chữa điện thoại",
      date: "15/04/2025",
      time: "10:00 - 11:00",
      status: "Hoàn thành",
      technician: "Kỹ thuật viên: Trần Văn B",
      total: "250,000 ₫",
      items: [
        { name: "Thay màn hình", price: "200,000 ₫" },
        { name: "Phí dịch vụ", price: "50,000 ₫" },
      ],
      rating: 5,
    },
    {
      id: "BK-0019",
      service: "Sửa chữa laptop",
      date: "22/03/2025",
      time: "14:00 - 16:00",
      status: "Hoàn thành",
      technician: "Kỹ thuật viên: Lê Thị C",
      total: "450,000 ₫",
      items: [
        { name: "Thay bàn phím", price: "350,000 ₫" },
        { name: "Vệ sinh máy", price: "50,000 ₫" },
        { name: "Phí dịch vụ", price: "50,000 ₫" },
      ],
      rating: 4,
    },
    {
      id: "BK-0015",
      service: "Sửa chữa máy tính",
      date: "05/03/2025",
      time: "09:00 - 10:30",
      status: "Đã hủy",
      technician: "",
      total: "",
      items: [],
      rating: 0,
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
                className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={`px-6 py-4 border-b flex flex-col md:flex-row justify-between md:items-center gap-3 ${
                    booking.status === "Hoàn thành"
                      ? "bg-green-50"
                      : "bg-red-50"
                  }`}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-semibold">
                        {booking.service}
                      </h2>
                      <Badge
                        className={`${
                          booking.status === "Hoàn thành"
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <p className="text-gray-500 text-sm">
                      Mã đơn: {booking.id}
                    </p>
                  </div>
                  {booking.rating > 0 && (
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill={i < booking.rating ? "#FFD700" : "none"}
                          stroke={i < booking.rating ? "#FFD700" : "#D1D5DB"}
                          strokeWidth="2"
                          className="mr-1"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                  )}
                </div>

                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    <div className="flex items-start gap-3">
                      <CalendarCheck
                        className={`${
                          booking.status === "Hoàn thành"
                            ? "text-green-500"
                            : "text-gray-500"
                        } h-5 w-5 mt-1`}
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Ngày thực hiện
                        </p>
                        <p className="font-medium">{booking.date}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        className={`${
                          booking.status === "Hoàn thành"
                            ? "text-green-500"
                            : "text-gray-500"
                        } h-5 w-5 mt-1`}
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          Thời gian
                        </p>
                        <p className="font-medium">{booking.time}</p>
                      </div>
                    </div>

                    {booking.technician && (
                      <div className="flex items-start gap-3">
                        <User
                          className={`${
                            booking.status === "Hoàn thành"
                              ? "text-green-500"
                              : "text-gray-500"
                          } h-5 w-5 mt-1`}
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-500">
                            Kỹ thuật viên
                          </p>
                          <p className="font-medium">{booking.technician}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {booking.status === "Hoàn thành" &&
                    booking.items.length > 0 && (
                      <Collapsible>
                        <CollapsibleTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full flex justify-between"
                          >
                            <span>Chi tiết thanh toán</span>
                            <Receipt className="h-4 w-4" />
                          </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="mt-4 space-y-4 bg-gray-50 p-4 rounded-md">
                          {booking.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between items-center"
                            >
                              <p className="text-gray-700">{item.name}</p>
                              <p className="font-medium">{item.price}</p>
                            </div>
                          ))}
                          <Separator />
                          <div className="flex justify-between items-center">
                            <p className="font-medium text-gray-700">
                              Tổng thanh toán:
                            </p>
                            <p className="font-bold text-techmate-purple text-lg">
                              {booking.total}
                            </p>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    )}

                  <div className="flex flex-wrap justify-end gap-3 mt-6 pt-6 border-t">
                    {booking.status === "Hoàn thành" && (
                      <>
                        <Button variant="outline" className="flex gap-2">
                          <Printer className="h-4 w-4" />
                          Xuất hóa đơn
                        </Button>
                        <Button className="flex gap-2">
                          <TicketCheck className="h-4 w-4" />
                          Đặt lịch lại
                        </Button>
                      </>
                    )}
                    {booking.status === "Đã hủy" && (
                      <Button variant="outline">Chi tiết</Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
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
