import mongoose from "mongoose";
import dotenv from "dotenv";

const CONNECTION = process.env.connection || "";
const connectDB = async () => {
  try {
    await mongoose.connect(CONNECTION);
    console.log("Database is connected successfully");
  } catch (error) {}
};
