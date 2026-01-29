import express from "express";
import userController from "../controllers/user.controller.js";
import authorization from "../middleware/auth.middleware.js";
import authController from "../controllers/auth.controller.js";
import upload from "../middleware/fileUpload.middleware.js";
// import { authRole } from "../middleware/authRole.js";
// import { authPremiss } from "../middleware/authPremiss.js";
const router = express.Router();

// Middleware to handle multipart errors
const handleMultipartError = (err, req, res, next) => {
  if (err) {
    console.error("Multipart error:", err.message);
    return res.status(400).json({
      message: "File upload error: " + err.message,
      success: false,
    });
  }
  next();
};

router.get("/", userController.getAllUsers);

// Apply multer middleware directly in the route with error handler
router.post(
  "/",
  upload.single("profileImage"),
  handleMultipartError,
  userController.createUser,
);

// yo role based wala ho
// router.delete(
//   "/:id",
//   authRole("Admin"),
//   authPremiss("DELETE"),
//   userController.deleteUser,
// );

// login
router.post("/login", authController.logIn);
router.post("/forgot-password", authController.forgotPassword);
router.post("/changePassword/:token", authController.changePassword);
// router.put("/:id", upload.single("profileImage"), userController.updateUser);
export default router;
