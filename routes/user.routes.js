import express from "express";
import userController from "../controllers/user.controller.js";
import authorization from "../middleware/auth.middleware.js";
import authController from "../controllers/auth.controller.js";
import upload from "../middleware/fileUpload.middleware.js";
import { authRole } from "../middleware/authRole.js";
import { authPremiss } from "../middleware/authPremiss.js";
import { validateUser } from "../middleware/validation.js";
const router = express.Router();

router.get("/", userController.getAllUsers);

// Apply multer middleware directly in the route with error handler
router.post("/upload", upload.single("image"), userController.createUser);

// yo role based wala ho
router.delete(
  "/:id",
  authorization,
  authRole("Admin"),
  authPremiss("DELETE"),
  userController.deleteUser,
);

// login
router.post("/login", authController.logIn);
router.post("/forgot-password", authController.forgotPassword);
router.post("/changePassword/:token", authController.changePassword);
router.put("/upload/:id", upload.single("image"), userController.updateUser);
export default router;
