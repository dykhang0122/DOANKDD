import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    serviceName: { type: String, required: true },
    serviceType: { type: String },
    imageUrl: { type: String },
    estimatedCompletionTime: { type: Date },
    description: { type: String },
  },
  { timestamps: true }
);

const Service = mongoose.model("Service", serviceSchema);
export default Service;
