import Appointment from "../../models/repairScheduling/appointments.model.js";
import Service from "../../models/deviceService/service.model.js";
import EmployeeWorkSchedule from "../../models/repairScheduling/employeeWork.model.js";

const availableTimeService = {
  async getAvailableTime(dateStr) {
    // Tạo mốc đầu – cuối ngày
    const date = new Date(dateStr);
    const startOfDay = new Date(date.setHours(0, 0, 0, 0));
    const endOfDay = new Date(date.setHours(23, 59, 59, 999));

    // Lấy danh sách ca trực trong ngày
    const shifts = await EmployeeWorkSchedule.find({
      startTime: { $lt: endOfDay },
      endTime: { $gt: startOfDay },
      status: "Đang trực",
    })
      .populate({
        path: "employeeId",
        select: "fullName email phoneNumber role",
      })
      .populate({
        path: "appointmentId",
        populate: [
          { path: "userId", select: "fullName email phoneNumber" },
          { path: "deviceTemplateId" },
          { path: "serviceId", select: "estimatedDuration" },
        ],
      });

    // Tạo danh sách khung giờ chuẩn
    const slotList = [];
    for (let hour = 8; hour < 17; hour++) {
      slotList.push(`${hour.toString().padStart(2, "0")}:00`);
    }

    // Bản đồ lưu các giờ đã bị chiếm
    const busySlotMap = {};

    for (const shift of shifts) {
      const techName = shift.employeeId?.fullName || "Kỹ thuật viên";
      const shiftStart = shift.startTime;
      const shiftEnd = shift.endTime;

      for (const slot of slotList) {
        // ⛔ Dùng new Date(...) sẽ sai nếu deploy server ở UTC hoặc các múi giờ khác
        // ✅ Khi cần đa múi giờ: đổi thành dayjs.tz(..., "Asia/Ho_Chi_Minh").toDate()
        const slotDate = new Date(`${dateStr}T${slot}:00`);

        // Bỏ qua slot nếu ngoài ca làm
        if (slotDate < shiftStart || slotDate >= shiftEnd) continue;

        const appointments = shift.appointmentId || [];
        const isBusy = appointments.some((appt) => {
          const apptStart = appt.appointmentTime;
          const duration = appt.serviceId?.estimatedDuration || 60;
          const apptEnd = new Date(apptStart.getTime() + duration * 60000);
          return slotDate >= apptStart && slotDate < apptEnd;
        });

        if (isBusy) {
          if (!busySlotMap[slot]) busySlotMap[slot] = [];
          busySlotMap[slot].push(techName);
        }
      }
    }

    // Tính các slot còn trống (ít nhất 1 người rảnh)
    const availableTimes = slotList.filter((slot) => {
      const busy = busySlotMap[slot]?.length || 0;
      return busy < shifts.length;
    });

    return {
      availableTimes,
      shifts,
      fullSlots: busySlotMap,
    };
  },
};

export default availableTimeService;
