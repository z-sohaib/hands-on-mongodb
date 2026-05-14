import express from "express";
import { adminOnly, auth } from "../middlewares/auth.middleware.js";
import {
  register,
  login,
  profile,
  admin,
} from "../controllers/users.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", auth, profile);
router.get("/admin", auth, adminOnly, admin);

export default router;
