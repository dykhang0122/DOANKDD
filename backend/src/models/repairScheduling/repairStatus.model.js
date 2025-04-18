import mongoose from "mongoose";

const repairStatusSchema = new mongoose.Schema(
  {
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
    },
    status: {
      type: String,
      enum: ["In Repair", "Waiting for Customer", "Completed", "Cancelled"],
      required: true,
    },

    statusLog: [
      {
        status: {
          type: String,
          enum: ["In Repair", "Waiting for Customer", "Completed", "Cancelled"],
          default: "In Repair",
        },
        time: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

const RepairStatus = mongoose.model("RepairStatus", repairStatusSchema);
export default RepairStatus;
