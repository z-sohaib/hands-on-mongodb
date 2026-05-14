import express from "express";
import User from "../models/user.model.js";
import {
  comparePasswords,
  createToken,
  hashPassword,
} from "../utils/password.js";
import { adminOnly, auth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { username, password, role } = req.body;

    const userExists = await User.findOne({ username });

    if (userExists) {
      throw new Error("User already exists");
    }

    const hashedPassword = await hashPassword(password);

    const newUser = new User({
      username,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    res
      .status(201)
      .json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user) {
      throw new Error("Invalid username or password");
    }

    const matched = await comparePasswords(password, user.password);
    if (!matched) {
      throw new Error("Invalid username or password");
    }

    const token = createToken(user);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
      },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      throw new Error("User not found");
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

router.get("/admin", auth, adminOnly, async (req, res) => {
  try {
    const adminUsers = await User.find({ role: "admin" }).select("-password");

    res.status(200).json(adminUsers);
  } catch (error) {
    res.status(403).json({ message: error.message });
  }
});

export default router;
