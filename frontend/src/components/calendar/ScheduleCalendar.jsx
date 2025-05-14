import React, { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { useQuery } from "@tanstack/react-query";
import scheduleService from "@/services/scheduleService";
import dayjs from "dayjs";
import CalendarContextMenu from "./CalendarContextMenu";
import { X } from "lucide-react";

const ScheduleCalendar = ({
  employeeId,
  selectedDate,
  onSelect,
  className,
  allowDayOffAction = false,
}) => {
  const [displayedMonth, setDisplayedMonth] = useState(
    selectedDate || new Date()
  );
  const [openMenuDate, setOpenMenuDate] = useState(null);

  const {
    data: scheduleResponse,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: [
      "schedule",
      displayedMonth.getMonth(),
      displayedMonth.getFullYear(),
      employeeId,
    ],
    queryFn: () => {
      const monthStr = `${displayedMonth.getFullYear()}-${String(
        displayedMonth.getMonth() + 1
      ).padStart(2, "0")}`;
      return scheduleService.getMonthSchedule(employeeId, monthStr);
    },
    enabled: !!employeeId,
  });

  const scheduleData = scheduleResponse?.data || [];

  const modifiers = {
    working: scheduleData
      .filter((item) => item.status === "working")
      .map((item) => new Date(item.date)),
    busy: scheduleData
      .filter((item) => item.status === "busy")
      .map((item) => new Date(item.date)),
    off: scheduleData
      .filter((item) => item.status === "off")
      .map((item) => new Date(item.date)),
  };

  const handleSetDayOff = async (dateStr) => {
    try {
      console.log("[SetDayOff] Ngày gửi lên backend:", dateStr, typeof dateStr);
      const response = await scheduleService.setDayOff(employeeId, dateStr);
      console.log("Đặt ngày nghỉ thành công:", response);
      setOpenMenuDate(null);
      refetch();
    } catch (error) {
      console.error("Lỗi khi đặt ngày nghỉ:", error);
    }
  };

  const handleRemoveDayOff = async (dateStr) => {
    try {
      const response = await scheduleService.removeDayOff(employeeId, dateStr);
      console.log("Xóa ngày nghỉ thành công:", response);
      setOpenMenuDate(null);
      refetch();
    } catch (error) {
      console.error("Lỗi khi xóa ngày nghỉ:", error);
    }
  };

  const DayContent = ({ date }) => {
    const dateStr = dayjs(date).format("YYYY-MM-DD");
    const item = scheduleData.find((d) => d.date === dateStr);
    const count = item?.appointmentCount || 0;

    const handleRightClick = (e) => {
      if (!allowDayOffAction) return;
      e.preventDefault();
      setOpenMenuDate(dateStr);
    };

    return (
      <div
        onContextMenu={allowDayOffAction ? handleRightClick : undefined}
        className="w-full h-full"
        style={{ height: "100%", width: "100%" }}
      >
        {allowDayOffAction ? (
          <CalendarContextMenu
            open={openMenuDate === dateStr}
            onClose={() => setOpenMenuDate(null)}
            dateStr={dateStr}
            onSetDayOff={handleSetDayOff}
            onRemoveDayOff={handleRemoveDayOff}
            isOff={item?.status === "off"}
          >
            <div
              className="relative flex flex-col items-center justify-center h-full w-full"
              style={{ minHeight: 60 }}
            >
              <span className="text-sm relative">
                {date.getDate()}
                {item?.status === "off" && (
                  <X className="absolute w-6 h-6 text-red-600 pointer-events-none top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                )}
              </span>

              {count > 0 && (
                <span
                  className="text-[13px] text-gray-600 mt-0.5"
                  title={`${count} đơn cần xử lý`}
                >
                  ({count})
                </span>
              )}
            </div>
          </CalendarContextMenu>
        ) : (
          <div
            className="relative flex flex-col items-center justify-center h-full w-full"
            style={{ minHeight: 60 }}
          >
            <span className="text-sm">{date.getDate()}</span>
            {count > 0 && (
              <span
                className="text-[13px] text-gray-600 mt-0.5"
                title={`${count} đơn cần xử lý`}
              >
                ({count})
              </span>
            )}
          </div>
        )}
      </div>
    );
  };

  // Đóng context menu khi click ra ngoài
  React.useEffect(() => {
    const handleClick = () => setOpenMenuDate(null);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  if (isLoading) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Đang tải lịch làm việc...
      </div>
    );
  }

  return (
    <div className="relative">
      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={onSelect}
        month={displayedMonth}
        onMonthChange={setDisplayedMonth}
        className={`rounded-lg border shadow p-4 bg-white ${className || ""}`}
        modifiers={modifiers}
        modifiersClassNames={{
          working: "bg-green-200 text-green-800",
          busy: "bg-yellow-200 text-yellow-800",
          off: "bg-red-200 text-red-800",
        }}
        components={{ DayContent }}
        classNames={{
          table: "w-full border-separate border-spacing-0",
          head_row: "",
          head_cell:
            "text-muted-foreground w-[70px] h-[70px] font-bold text-base text-center [border-bottom-width:2px] [border-right-width:2px] border-gray-400 bg-gray-50",
          row: "",
          cell: "w-[70px] h-[70px] p-0 [border-bottom-width:2px] [border-right-width:2px] border-gray-400 bg-white relative",
          day: "w-full h-full flex flex-col items-center justify-center rounded-md font-medium cursor-pointer transition-colors duration-100 hover:bg-primary/10 aria-selected:bg-blue-100 aria-selected:text-blue-900 aria-selected:font-bold border border-transparent aria-selected:border-gray-500",
          caption_label: "text-lg font-semibold mb-2 text-center",
        }}
      />

      {/* ✅ Legend */}
      <div className="mt-4 flex gap-4 text-sm text-gray-600 px-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-green-200 border border-green-600" />
          Làm việc
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-yellow-200 border border-yellow-600" />
          Có lịch hẹn
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-red-200 border border-red-600" />
          Nghỉ
        </div>
      </div>
    </div>
  );
};

export default ScheduleCalendar;
