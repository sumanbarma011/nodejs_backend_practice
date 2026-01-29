import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";
import cloudinaryConfig from "./cloudinary.js";
import fileRouter from "./routes/fileUploads.routes.js";
import cloudinary from "cloudinary";

const app = express();
dotenv.config();
const PORT = process.env.port || 4000;
const CONNECTION = process.env.connection || "";

//middleware - Apply JSON parsing with size limit to avoid issues with multipart
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/file", fileRouter);
app.use("/api/user", userRoutes);
app.use("/api/post", postRoutes);

mongoose
  .connect(CONNECTION)
  .then(() => {
    console.log("Database is connected successfully... ");
  })
  .catch(() => {
    console.log("Database is not connected..");
  });

//cloudinary config
cloudinaryConfig();
// eg of cloudinary upload
const uploadImage = async () => {
  try {
    console.log("===========");

    const upload = await cloudinary.v2.uploader.upload(
      "https://assets.bucketlistly.blog/sites/5adf778b6eabcc00190b75b1/content_entry5adf77af6eabcc00190b75b6/6075185986d092000b192d0a/files/best-free-travel-images-main-image-hd-op.jpg",
      {
        folder: "Images",
        resource_type: "image",
        overwrite: true,
      },
    );
    console.log("Uploaded successfully", upload);
  } catch (error) {
    console.log("not defined");

    console.log(error.message || "Could not upload Image ");
  }
};
uploadImage();

// delete image
const deleteImage = async (public_id) => {
  try {
    const deleteImage = await cloudinary.v2.uploader.destroy(public_id);
    console.log("File deleted successfully", deleteImage);
  } catch (error) {
    console.log(error.message || "Could not delete image");
  }
};
// deleteImage("Images/ai4ocu2gozthzpouhtuo");

// empty routes
app.get("/", (req, res) => {
  res.send('<div style:"height:100vh"> WELCOME TO THE BACKEND👍...</div>');
});

app.listen(PORT, (req, res) => {
  console.log(`server is running http://localhost:${PORT}`);
});
