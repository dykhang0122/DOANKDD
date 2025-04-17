import mongoose from "mongoose";

const repairStatusSchema = new mongoose.Schema(
  {
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
    },
    type: {
      type: String,
      enum: ["In Repair", "Waiting for Customer", "Completed", "Cancelled"],
      required: true,
    },
  },
  { timestamps: true }
);

const RepairStatus = mongoose.model("RepairStatus", repairStatusSchema);
export default RepairStatus;
