import mongoose from "mongoose";
// import { use } from "react";
const userScheme = new mongoose.Schema(
  {
    name: { type: String, required: true, min: 3 },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, min: 8 },
    dateOfBirth: { type: String, required: true },
    address: { type: String, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    profileImage: { url: { type: String }, publicId: { type: String } },
    // for role based access control create role for now we have admin and user
    // Role: { type: String, enum: ["Admin", "User"], default: "User" },
    passwordResetToken: String,
    passwordResetExpires: Date,
  },

  { timestamps: true },
);
const userModel = mongoose.model("user", userScheme);
export default userModel;
