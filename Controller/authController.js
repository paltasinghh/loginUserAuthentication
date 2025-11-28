import dotenv from "dotenv";
dotenv.config();

import { generateToken } from "../Utils/jwt.js";
import cookieHandler from "../middlewares/cookieHandler.js";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user)
      return res.status(400).json({ message: "Email does not exist!" });

    // Check account status
    if (user.status === "inactive" || user.status === "pending") {
      return res.status(403).json({
        message:
          "Your account is inactive or pending. Please contact administrator.",
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Entered password is incorrect" });

    // Generate JWT (never include password)
    const token = generateToken(
      { userId: user.userId, email: user.email },
      "1h"
    );

    // Set cookie
    cookieHandler(res, token);

    // Build redirect URL (optional)
    const baseUrl = process.env.ADMIN_BASE_URL?.replace(/\/+$/, "") || "";
    const redirectUrl = `${baseUrl}/signin/${token}`;

    return res.status(200).json({
      message: "Successfully logged in!",
      redirectUrl,
      token,
      user: {
        userId: user.userId,
        email: user.email,
        status: user.status,
      },
    });
  } catch (err) {
    console.error("Login Error:", err.message);
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

export const logoutUser = (req, res) => {
    try {
      res.clearCookie("auth", {
        httpOnly: true,
        sameSite: "strict",
        secure: false, // set true only in HTTPS
      });
  
      return res.status(200).json({
        message: "Logged out successfully",
      });
    } catch (err) {
      return res.status(500).json({
        message: "Logout failed",
        error: err.message,
      });
    }
  };
  