import React, { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import employeeService from "@/services/employeeService";
import scheduleService from "@/services/scheduleService";
import employeeWorkService from "@/services/employeeWorkService";
import ScheduleCalendar from "@/components/calendar/ScheduleCalendar";
import ScheduleBoard from "@/components/calendar/ScheduleBoard";
import dayjs from "dayjs";
import { useQuery } from "@tanstack/react-query";
import { Appointment, AvailableTimeData } from "@/types";

interface Employee {
  _id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  phone?: string;
  address?: string;
  avatar_url?: string;
}

interface ConfirmOrderDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (employeeId: string) => void;
  order: Appointment;
}

const ConfirmOrderDialog: React.FC<ConfirmOrderDialogProps> = ({
  open,
  onClose,
  onConfirm,
  order,
}) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [displayedMonth, setDisplayedMonth] = useState<Date>(new Date());

  // Lấy danh sách nhân viên
  useEffect(() => {
    if (open) {
      employeeService.getEmployees().then(setEmployees);
    }
  }, [open]);

  const selectedEmp = employees.find((e) => e._id === selectedEmployee);

  // Format ngày/tháng
  const monthStr = useMemo(() => {
    return `${displayedMonth.getFullYear()}-${String(
      displayedMonth.getMonth() + 1
    ).padStart(2, "0")}`;
  }, [displayedMonth]);

  const formattedDate = useMemo(() => {
    return dayjs(selectedDate).format("YYYY-MM-DD");
  }, [selectedDate]);

  const { data: employeeWork } = useQuery({
    queryKey: ["employee-work"],
    queryFn: () => employeeWorkService.getMyEmployeeWorks(),
    enabled: !!selectedEmployee,
  });

  const employeeWorkScheduleId = employeeWork?.data?.[0]?._id;

  console.log(">> employeeWorkScheduleId", employeeWorkScheduleId);

  // Lấy lịch ngày
  const { data: availableTimes } = useQuery<AvailableTimeData>({
    queryKey: ["availableTimes", employeeWorkScheduleId, formattedDate],
    queryFn: () =>
      scheduleService.getAnAvailableTime(employeeWorkScheduleId, formattedDate),
    enabled: !!employeeWorkScheduleId && !!formattedDate,
  });

  console.log("availableTimes", availableTimes);

  // Chuẩn bị dữ liệu cho ScheduleBoard
  const scheduleItemsForBoard = Array.isArray(availableTimes?.appointmentToday)
    ? availableTimes.appointmentToday.map((item) => ({
        id: item._id,
        timeSlot: item.appointmentTime,
        serviceName: item.serviceId?.serviceName || "N/A",
        phoneNumber: item.userId?.phoneNumber || "N/A",
        content: item.description || "",
        customer: item.userId?.fullName || "Khách hàng",
        description: item.description || "N/A",
        status: item.status,
      }))
    : [];

  // Xử lý chọn ngày trên lịch
  const handleDateSelect = (date: Date) => {
    if (!(date instanceof Date) || isNaN(date.getTime())) return;
    setSelectedDate(date);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[1400px] w-full min-h-[500px] max-h-[100vh]">
        <DialogHeader>
          <DialogTitle>Chọn nhân viên xác nhận đơn</DialogTitle>
        </DialogHeader>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-6 overflow-y-auto"
          style={{ maxHeight: "80vh" }}
        >
          {/* Bên trái: Thông tin đơn hàng đơn giản */}
          <div className="col-span-12 md:col-span-3 flex flex-col items-center justify-start">
            <div className="bg-white rounded-xl border p-4 w-full flex flex-col items-center">
              <div className="text-lg font-semibold mb-4 flex items-center gap-2">
                Thông tin đơn hàng
              </div>
              <div className="w-full text-left space-y-2 text-base">
                <div>
                  <span className="font-semibold">Mã đơn:</span>{" "}
                  {order?.orderCode || order?._id}
                </div>
                <div>
                  <span className="font-semibold">Khách hàng:</span>{" "}
                  {order?.userId?.fullName}
                </div>
                <div>
                  <span className="font-semibold">Dịch vụ:</span>{" "}
                  {order?.serviceId?.serviceName}
                </div>
                <div>
                  <span className="font-semibold">Ngày đặt:</span>{" "}
                  {order?.appointmentTime
                    ? new Date(order.appointmentTime).toLocaleDateString()
                    : ""}
                </div>
                <div>
                  <span className="font-semibold">Trạng thái:</span>{" "}
                  {order?.status}
                </div>
                <div>
                  <span className="font-semibold">Chi phí:</span> ₫
                  {order?.estimatedCost?.toLocaleString("vi-VN")}
                </div>
              </div>
              {/* Dropdown chọn nhân viên */}
              <div className="mt-6 w-full">
                <label className="block font-semibold mb-1">
                  Chọn nhân viên xác nhận
                </label>
                <Select
                  value={selectedEmployee}
                  onValueChange={setSelectedEmployee}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Chọn nhân viên" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.map((emp) => (
                      <SelectItem key={emp._id} value={emp._id}>
                        {emp.fullName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {/* Thông tin nhân viên đã chọn */}
              {selectedEmp && (
                <div className="mt-6 w-full bg-white rounded-xl border p-4 flex flex-col items-center">
                  {/* Tên nhân viên */}
                  <div className="font-bold text-lg text-center mb-1">
                    {selectedEmp.fullName}
                  </div>
                  {/* Chức vụ */}
                  <div className="text-gray-500 text-sm mb-2">
                    Kỹ thuật viên
                  </div>
                  {/* Trạng thái */}
                  <div className="mb-4">
                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-semibold">
                      Đang trực
                    </span>
                  </div>
                  {/* Box số lượng công việc */}
                  <div className="w-full flex flex-col gap-2">
                    <div className="bg-blue-50 rounded-lg py-2 flex flex-col items-center">
                      <span className="text-blue-600 font-bold text-xl">0</span>
                      <span className="text-blue-500 text-sm">
                        Tổng công việc
                      </span>
                    </div>
                    <div className="bg-green-50 rounded-lg py-2 flex flex-col items-center">
                      <span className="text-green-600 font-bold text-xl">
                        0
                      </span>
                      <span className="text-green-500 text-sm">Hoàn thành</span>
                    </div>
                    <div className="bg-yellow-50 rounded-lg py-2 flex flex-col items-center">
                      <span className="text-yellow-700 font-bold text-xl">
                        0
                      </span>
                      <span className="text-yellow-700 text-sm">Chờ xử lý</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* Lịch calendar - ở giữa */}
          <div className="col-span-12 md:col-span-4 flex flex-col items-center justify-start">
            <div className="bg-white rounded-lg border p-4 w-full flex justify-center">
              <ScheduleCalendar
                employeeId={selectedEmployee}
                selectedDate={selectedDate}
                onSelect={handleDateSelect}
                className="rounded-md"
              />
            </div>
          </div>
          {/* Bảng công việc - bên phải */}
          <div className="col-span-12 md:col-span-5 bg-white rounded-lg border p-2 overflow-x-auto">
            <div className="min-w-[600px]">
              <ScheduleBoard
                date={selectedDate}
                scheduleItems={scheduleItemsForBoard}
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button
            onClick={() => {
              if (selectedEmployee) onConfirm(selectedEmployee);
            }}
            disabled={!selectedEmployee}
          >
            Xác nhận
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmOrderDialog;
