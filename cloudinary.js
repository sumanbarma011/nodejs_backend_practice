import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();

// configure cloudinary
const cloudinaryConfig = async () => {
  try {
    await cloudinary.config({
      cloud_name: process.env.CLOUDNAME,
      api_key: process.env.API_KEY,
      api_secret: process.env.API_SECRET,
    });
    console.log("Cloudinary Configured......");
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Could not configure cloudinary" });
  }
};
export default cloudinaryConfig;
