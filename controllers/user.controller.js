import { response } from "express";
import userModel from "../models/user.models.js";
import bcrypt from "bcrypt";
import cloudinary from "cloudinary";
const userController = {};

userController.getAllUsers = async (req, res) => {
  console.log("=================");

  try {
    const users = await userModel.find({});
    if (users) {
      res.status(200).json({
        message: "Users fetched successfully",
        success: true,
        payload: users,
      });
    } else {
      res.status(404).json({ message: "No users found", success: false });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

userController.createUser = async (req, res) => {
  try {
    console.log("=========================");

    const { name, email, password, dateOfBirth, address, gender } = req.body;
    console.log(req.file);
    if (
      !name ||
      !email ||
      !password ||
      !dateOfBirth ||
      !address ||
      !gender ||
      !req.file
    ) {
      res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = bcrypt.hashSync(password, salt);
    console.log(hashedPassword);

    console.log(salt);
    const newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
      dateOfBirth,
      address,
      gender,
      profileImage: {
        url: req.file.path,
        publicId: req.file.filename,
      },
    });
    console.log(newUser);

    if (newUser) {
      console.log("==============");

      res.status(201).json({ data: newUser, message: "New Users is created" });
    } else {
      res.status(404).json({ message: "No user is found..." });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Something went wrong " });
  }
};

// updated user
userController.updateUser = async (req, res) => {
  console.log("updated user vitraa ko");
  console.log("===============");

  const id = req.params.id;
  console.log(id);

  const updatedUser = await userModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  console.log(updatedUser);
  console.log("file is :", req.file);

  if (!req.file) {
    return res.status(400).json({
      message: "no file uploaded",
      sucess: false,
    });
  }
  // delete the old image
  if (updatedUser.profileImage.publicId) {
    console.log("++++++++++++++++++++++++++++");
    await cloudinary.v2.uploader.destroy(updatedUser.profileImage.publicId);
  }
  // updated the new image

  console.log("________");

  updatedUser.profileImage = {
    url: req.file.path,
    publicId: req.file.filename,
  };
  console.log(updatedUser.profileImage);

  await updatedUser.save();
  if (!updatedUser) {
    return res.status(404).json({
      message: "user not found",
      sucess: false,
    });
  }
  res.status(200).json({ message: "success" });
};

// delete the user
userController.deleteUser = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await userModel.findByIdAndDelete(id);
    const updatedData = await userModel.findById(id);
    if (updatedData) {
      res.status(400).json({ message: " User is not available" });
    } else {
      res.status(200).json({ message: "User is deleted successfully" });
    }
  } catch (error) {
    response
      .status(500)
      .json({ message: error.message || "Something went wrong" });
  }
};
// userController.updateUser = async (req, res) => {
//   const id = req.params.id;
//   const updatedUser = await userModel.findByIdAndUpdate(id, req.body, {
//     new: true,
//   });
//   if (!req.file) {
//     return res
//       .status(400)
//       .json({ message: "no file uploaded", success: false });
//   }
//   // delete the old image
//   if (!updatedUser.profileImage.publicId) {
//     await cloudinary.v2.uploader.destroy(updatedUser.profileImage.publicId);
//   }

//   // update new image
//   updatedUser.profileImage = {
//     url: req.file.path,
//     publicId: req.file.filename,
//   };
//   await updatedUser.save();
//   if (!updatedUser) {
//     return res.status(404).json({ message: "User not found", success: false });
//   }
// };
export default userController;
