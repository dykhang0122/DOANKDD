import mongoose from "mongoose";

const partSchema = new mongoose.Schema(
  {
    partName: { type: String, required: true },
    type: { type: String },
    imageUrl: { type: String },
    description: { type: String },
    price: { type: String }, // hoặc Number nếu dùng số
  },
  { timestamps: true }
);

const Part = mongoose.model("Part", partSchema);
export default Part;
