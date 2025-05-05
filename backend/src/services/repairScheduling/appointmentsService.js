import baseService from "../baseService.js";
import Appointment from "../../models/repairScheduling/appointments.model.js";
import repairStatusService from "./repairStatusService.js";
import Service from "../../models/deviceService/service.model.js";
import EmployeeWork from "../../models/repairScheduling/employeeWork.model.js";

const base = baseService(Appointment, {
  populateFields: ["userId", "deviceTemplateId", "serviceId", "employeeId"],
});

const appointmentsService = {
  ...base,
  async updateAppointmentAutoRepairStatus(id, data) {
    const previousAppointment = await Appointment.findById(id);
    const update = await base.update(id, data);
    if (update && data.status === "confirmed") {
      const existed = await repairStatusService.getOne({
        appointmentId: update._id,
      });

      if (!existed) {
        const service = await Service.findById(update.serviceId);
        let estimatedMinutes = service?.estimatedDuration || 0;
        estimatedMinutes += 15;

        const now = new Date();
        const estimatedCompletionTime = new Date(
          now.getTime() + estimatedMinutes * 60000
        );

        await repairStatusService.create({
          appointmentId: update._id,
          status: "Checking",
          statusLog: [{ status: "Checking", time: now }],
          estimatedCompletionTime,
        });
      }
    }
    // ✅ Nếu đổi nhân viên: cập nhật lại employeeWork
    const oldEmployeeId = previousAppointment.employeeId?.toString();
    const newEmployeeId = update.employeeId?.toString();

    if (oldEmployeeId && newEmployeeId && oldEmployeeId !== newEmployeeId) {
      // ❌ Gỡ khỏi employeeWork của nhân viên cũ
      await EmployeeWork.updateOne(
        { employeeId: oldEmployeeId },
        { $pull: { appointmentId: update._id } }
      );

      // ✅ Thêm vào employeeWork của nhân viên mới
      await EmployeeWork.updateOne(
        { employeeId: newEmployeeId },
        { $addToSet: { appointmentId: update._id } }
      );
    }
    return update;
  },

  async lookupAppointment({ phoneNumber, orderCode }) {
    const appointment = await Appointment.findOne({ orderCode })
      .populate("userId")
      .populate("deviceTemplateId")
      .populate("serviceId")
      .populate("employeeId");

    if (!appointment || appointment.userId?.phoneNumber !== phoneNumber) {
      return null;
    }

    // Tìm trạng thái sửa chữa liên quan
    const repairStatus = await repairStatusService.getOne({
      appointmentId: appointment._id,
    });

    return {
      appointment,
      repairStatus,
    };
  },

  async findMany(filter = {}) {
    return Appointment.find(filter).populate([
      {
        path: "userId",
        select: "-password -refreshToken", // loại bỏ thông tin nhạy cảm nếu có
      },
      { path: "deviceTemplateId" },
      { path: "serviceId" },
      { path: "employeeId" },
    ]);
  },
};

export default appointmentsService;
