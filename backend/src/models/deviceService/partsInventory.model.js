import mongoose from "mongoose";

const partsInventorySchema = new mongoose.Schema(
  {
    partId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Part",
      required: true,
    },
    stockQuantity: { type: Number, required: true },
  },
  { timestamps: true }
);

const PartsInventory = mongoose.model("PartsInventory", partsInventorySchema);
export default PartsInventory;
