import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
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

    username: {
      type: String,
      required: true,
      minlength: 6,
      maxlength: 20,
      unique: true,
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
      unique: true,
    },

    phoneNumber: {
      type: Number,
      required: true,
      minlength: 10,
      maxlength: 15,
      match: /^0[1-9]{1}[0-9]{8}$/,
    },

    address: {
      type: String,
      required: true,
    },

    avatar_url: {
      type: String,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
