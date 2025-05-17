import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import ScheduleBoard from "@/components/calendar/ScheduleBoard";
import ScheduleCalendar from "@/components/calendar/ScheduleCalendar";
import scheduleService from "@/services/scheduleService";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const ViewDialogEmployee = ({ open, onOpenChange, work }) => {
  const [selectedDate, setSelectedDate] = useState(new Date(work?.startTime));

  if (!work) return null;

  const formattedDate = selectedDate.toLocaleDateString("en-CA");

  const { data: availableTimes = [], isLoading } = useQuery({
    queryKey: ["availableTimes", work._id, formattedDate],
    queryFn: () => scheduleService.getAnAvailableTime(work._id, formattedDate),
  });

  console.log("Ngày được chọn: >> ", formattedDate);
  console.log("ID làm việc nhân viên được chọn: >> ", work._id);
  console.log("Dư liệu lịch làm viên trong ngày hôm đó : >> ", availableTimes);

  const scheduleItems =
    work.appointmentId?.map((appointment) => ({
      id: appointment._id,
      timeSlot: appointment.appointmentTime,
      task: appointment.serviceId?.serviceName || "N/A",
      content: appointment.note || "",
      customer: appointment.userId?.fullName || "Khách hàng",
      device: appointment.deviceId?.deviceName || "N/A",
      status: appointment.status,
    })) || [];

  const employeeId =
    work.employeeId?._id || work.employeeId?.id || work.employeeId;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[1400px] w-full">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Chi tiết lịch làm việc
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Thông tin nhân viên - chiếm ít diện tích */}
          <div className="col-span-12 md:col-span-2 flex flex-col items-center justify-start space-y-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
              {work.employeeId?.avatar_url ? (
                <img
                  src={work.employeeId.avatar_url}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-400 text-sm">avatar</span>
              )}
            </div>
            <h3 className="text-base font-semibold text-center break-words">
              {work.employeeId?.fullName || "N/A"}
            </h3>
            <div>
              <Badge
                variant="secondary"
                className="bg-yellow-50 text-xs px-2 py-1"
              >
                {work.status}
              </Badge>
            </div>
            {work.note && (
              <div className="text-xs text-gray-700 text-center mt-2">
                {work.note}
              </div>
            )}
          </div>

          {/* Lịch calendar - chiếm vừa phải */}
          <div className="col-span-12 md:col-span-4 flex flex-col items-center justify-start">
            <div className="bg-white rounded-lg border p-4 w-full flex justify-center">
              <ScheduleCalendar
                employeeId={employeeId}
                selectedDate={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md"
                allowDayOffAction={true}
              />
            </div>
          </div>

          {/* Lịch làm việc trong ngày - chiếm nhiều diện tích nhất */}
          <div className="col-span-12 md:col-span-6 bg-white rounded-lg border p-2 overflow-x-auto">
            <div className="min-w-[600px]">
              <ScheduleBoard
                date={selectedDate}
                scheduleItems={scheduleItems}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewDialogEmployee;
