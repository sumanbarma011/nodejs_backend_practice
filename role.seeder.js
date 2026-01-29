import roleModel from "./models/role.model.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const seedModels = async () => {
  try {
    await mongoose.connect(process.env.connection).then(async () => {
      await roleModel.create(
        {
          name: "Admin",
          permissions: ["CREATE", "READ", "UPDATE", "DELETE"],
        },
        { name: "User", permissions: ["READ", "UPDATE"] },
      );
    });
    console.log("Roles seeded successfully");
  } catch (error) {
    console.log(error.message);
  }
};
seedModels();
