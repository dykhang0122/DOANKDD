import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatTime, formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Clock, FileText } from "lucide-react";

const ViewDialogEmployee = ({ open, onOpenChange, work }) => {
  if (!work) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Chi tiết lịch làm việc</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-6">
          {/* Cột trái - Thông tin nhân viên */}
          <div className="space-y-6">
            <div className="flex flex-col items-center space-y-3">
              <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                {work.employeeId?.avatar_url ? (
                  <img
                    src={work.employeeId.avatar_url}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-gray-400">avatar</span>
                )}
              </div>
              <h3 className="text-lg font-medium">
                {work.employeeId?.fullName || "N/A"}
              </h3>
            </div>

            <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Thời gian làm việc</span>
                </div>
                <div className="font-medium">
                  {formatTime(work.startTime)} - {formatTime(work.endTime)}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <FileText className="w-4 h-4" />
                  <span>Ngày</span>
                </div>
                <div className="font-medium">{formatDate(work.startTime)}</div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <FileText className="w-4 h-4" />
                  <span>Trạng thái</span>
                </div>
                <div>
                  <Badge variant="secondary" className="bg-yellow-50">
                    {work.status}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <FileText className="w-4 h-4" />
                  <span>Ghi chú</span>
                </div>
                <div className="text-sm text-gray-700">
                  {work.note || "Không có ghi chú"}
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải - Danh sách cuộc hẹn */}
          <div>
            <h4 className="font-medium mb-4">
              Danh sách cuộc hẹn ({work.appointmentId?.length || 0})
            </h4>
            <ScrollArea className="h-[300px]">
              {work.appointmentId && work.appointmentId.length > 0 ? (
                <div className="space-y-3">
                  {work.appointmentId.map((appointment) => (
                    <div
                      key={appointment._id}
                      className="bg-white p-3 rounded-lg border"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium">
                          {appointment.userId?.fullName || "Khách hàng"}
                        </h5>
                        <Badge variant="outline">
                          {appointment.status || "pending"}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600">
                        <Clock className="w-4 h-4 inline mr-2" />
                        {formatTime(appointment.appointmentTime)}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        <FileText className="w-4 h-4 inline mr-2" />
                        Dịch vụ: {appointment.serviceId?.serviceName || "N/A"}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 py-4">
                  Không có cuộc hẹn nào
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewDialogEmployee;
