import React from "react";
import { Button } from "@/components/ui/button";
import {
  Smartphone,
  Laptop,
  Tablet,
  Settings,
  Calendar,
  Clock,
  User,
  Phone,
  Wrench,
} from "lucide-react";
import { deviceTypes } from "./DeviceSelector";
import { format } from "date-fns";
import { useToast } from "@/components/ui/use-toast";

const BookingSummary = ({ formData, issueTypes, isSubmitting }) => {
  const { toast } = useToast();

  // Get device information
  const selectedDevice = deviceTypes.find(
    (device) => device.id === formData.deviceType
  );
  const DeviceIcon = selectedDevice ? selectedDevice.icon : Smartphone;

  // Get issue information
  const issues = formData.deviceType
    ? issueTypes[formData.deviceType] || []
    : [];
  const selectedIssue = issues.find(
    (issue) => issue.value === formData.issueType
  );

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Thông tin đặt lịch</h3>

      <div className="bg-tech-gray-light rounded-lg p-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-tech-blue/10 p-2">
            <DeviceIcon className="h-6 w-6 text-tech-blue" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Thiết bị</p>
            <p className="font-medium">{selectedDevice?.name || "Chưa chọn"}</p>
          </div>
        </div>

        {selectedIssue && (
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-tech-blue/10 p-2">
              <Wrench className="h-6 w-6 text-tech-blue" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Vấn đề</p>
              <p className="font-medium">{selectedIssue.label}</p>
            </div>
          </div>
        )}

        {formData.date && (
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-tech-blue/10 p-2">
              <Calendar className="h-6 w-6 text-tech-blue" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Ngày</p>
              <p className="font-medium">
                {format(formData.date, "dd/MM/yyyy")}
              </p>
            </div>
          </div>
        )}

        {formData.time && (
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-tech-blue/10 p-2">
              <Clock className="h-6 w-6 text-tech-blue" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Giờ</p>
              <p className="font-medium">{formData.time}</p>
            </div>
          </div>
        )}

        <div className="flex items-start gap-4">
          <div className="rounded-full bg-tech-blue/10 p-2">
            <User className="h-6 w-6 text-tech-blue" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Người đặt lịch</p>
            <p className="font-medium">{formData.fullName || "Chưa nhập"}</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="rounded-full bg-tech-blue/10 p-2">
            <Phone className="h-6 w-6 text-tech-blue" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Liên hệ</p>
            <p className="font-medium">{formData.phoneNumber || "Chưa nhập"}</p>
            <p className="text-sm text-muted-foreground">
              {formData.email || ""}
            </p>
          </div>
        </div>
      </div>

      <Button
        type="submit"
        className="w-full bg-tech-orange hover:bg-tech-orange/90 text-white"
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Đang xử lý..." : "Xác nhận đặt lịch"}
      </Button>
    </div>
  );
};

export default BookingSummary;
