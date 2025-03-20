import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema(
  {
    _id: {
      type: Number,
      required: true,
    },

    role: {
      type: String,
      required: true,
      unique: true,
    },

    permissions: {
      type: [String],
      required: true,
    },
  },
  { timestamps: true }
);

const Permission = mongoose.model("Permission", permissionSchema);
export default Permission;
