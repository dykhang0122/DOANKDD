import React from "react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TimeSlot from "./TimeSlot";

const ScheduleBoard = ({ date, scheduleItems }) => {
  // Format the date for display - showing full date in Vietnamese locale
  const formattedDate = format(date, "dd 'tháng' M, yyyy", { locale: vi });

  // Create an object mapping timeSlots to their respective items
  const scheduleMap = scheduleItems.reduce((acc, item) => {
    acc[item.timeSlot] = item;
    return acc;
  }, {});

  // Generate all hourly time slots from 8:00 to 17:00
  const allTimeSlots = Array.from({ length: 10 }, (_, i) => {
    const hour = i + 8;
    const timeSlot = `${hour}:00 - ${hour + 1}:00`;
    return {
      timeSlot,
      scheduleItem: scheduleMap[timeSlot] || {
        id: `empty-${hour}`,
        timeSlot,
        task: "",
        content: "",
        customer: "",
        device: "",
        status: "",
      },
    };
  });

  return (
    <Card className="w-full mx-auto shadow-sm border-gray-200">
      <CardHeader className="bg-white py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-medium flex items-center gap-2 text-gray-800">
            <Calendar className="h-5 w-5 text-blue-600" />
            Lịch làm việc ngày {formattedDate}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-600">
                  Thời gian
                </TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-600">
                  Dịch vụ
                </TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-600">
                  Khách hàng
                </TableHead>
                <TableHead className="py-3 px-4 text-left font-semibold text-gray-600">
                  Nội dung
                </TableHead>
                <TableHead className="py-3 px-4 text-center font-semibold text-gray-600">
                  Trạng thái
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allTimeSlots.map(({ timeSlot, scheduleItem }, index) => (
                <TimeSlot
                  key={scheduleItem.id}
                  timeSlot={timeSlot}
                  task={scheduleItem.task}
                  content={scheduleItem.content}
                  customer={scheduleItem.customer}
                  status={scheduleItem.status}
                  isEven={index % 2 === 0}
                />
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScheduleBoard;
