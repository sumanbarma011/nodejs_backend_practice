import userModel from "../models/user.models.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import nodeMailer from "nodemailer";
const auth = {};

auth.logIn = async (req, res) => {
  try {
    console.log(req.body);

    const { email, password } = req.body;

    console.log(email, password);
    const user = await userModel.findOne({ email }).select("+pasword");
    const passwordMatch = bcrypt.compareSync(password, user.password);
    if (!passwordMatch) {
      res.status(400).json({ message: "Invalid Credentials", success: false });
    }
    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRETKEY, {
      expiresIn: "1hrs",
    });
    res.status(201).json({
      message: "User logged in successfully",
      success: true,
      payload: {
        email: user.email,
        name: user.name,
        _id: user._id,
        role: user.role,
        token: token,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "something went wrong",
      success: false,
    });
  }
};

// change password or forgot password
auth.forgotPassword = async (req, res) => {
  try {
    const email = req.body.email;
    console.log(email);

    // FIND THE EMAIL IN DATABASE
    const exitsEmail = await userModel.findOne({ email });
    // IF USER NOT FOUND
    if (!exitsEmail) {
      res.status(404).json({ message: "User not found", success: false });
    }
    // token generation
    const token = jwt.sign({ _id: exitsEmail._id }, process.env.JWT_SECRETKEY, {
      expiresIn: "1h",
    });
    // expires of ink
    exitsEmail.passwordResetToken = token;
    exitsEmail.passwordResetExpires = Date.now() + 60 * 60 * 1000;
    console.log(exitsEmail.passwordResetExpires); // 1hrs of time
    await exitsEmail.save();

    // GENERATE A LINK TO SEND IN THE MAIL
    const link = `${process.env.BASE_URL}/user/reset-password/${token}`;

    // SEND A MAIL
    const transporter = nodeMailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL, pass: process.env.PASSWORD },
    });

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: exitsEmail.email,
      subject: "RESET PASSWORD",
      text: `Please click on the link to reset your password ${link} `,
    });
    res.status(201).json({
      message: "Password Reset Link Sent Successfully...",
      success: true,
      payload: { data: { email: exitsEmail.email } },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "something went wrong!!!",
      success: false,
    });
  }
};
auth.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword, confirmPassword } = req.body;
    const token = req.params.token;
    console.log("===========");

    console.log(token);

    // decode token
    const decode = jwt.verify(token, process.env.JWT_SECRETKEY);

    console.log(decode);
    const user = await userModel.findOne({
      _id: decode._id,
      passwordResetToken: token,
      passwordResetExpires: { $gt: Date.now() },
    });
    console.log(user);
    if (!user) {
      res.status(404).json({ message: "User not available" });
    }
    const passwordMatch = bcrypt.compareSync(oldPassword, user.password);
    console.log(passwordMatch);

    if (!(newPassword == confirmPassword)) {
      res.status(400).json({
        message: "old password didnot match",
        sucess: false,
      });
    }
    // if (!newPassword == confirmPassword) {
    //     res.status(400).json({
    //         message: " password didnot match",
    //         sucess: false
    //     })
    // }
    const salt = bcrypt.genSaltSync(10);
    user.password = bcrypt.hashSync(newPassword, salt);
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    res.status(201).json({
      message: "password reset sucessfully",
      sucess: true,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Something went wrong",
    });
  }
};
export default auth;
