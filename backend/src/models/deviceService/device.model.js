import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    warrantyId: { type: mongoose.Schema.Types.ObjectId, ref: "Warranty" },
    deviceName: { type: String, required: true },
    warrantyPeriod: { type: String }, // hoặc type: Date nếu bạn dùng mốc thời gian
    type: { type: String },
  },
  { timestamps: true }
);

const Device = mongoose.model("Device", deviceSchema);
export default Device;
