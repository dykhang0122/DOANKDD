import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: true,
    },

    lastname: {
      type: String,
      required: true,
    },

    fullname: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
    },

    email: {
      type: String,
      required: true,
      minlength: 6,
      maxlength: 50,
    },

    phoneNumber: {
      type: Number,
      required: true,
      minlength: 10,
      maxlength: 15,
      match: /^0[1-9]{1}[0-9]{8}$/,
    },

    avatar_url: {
      type: String,
    },
  },
  { timestamps: true }
);

const Admin = mongoose.model("Admin", adminSchema);
export default Admin;
