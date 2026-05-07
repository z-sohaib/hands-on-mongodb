import express from "express";
import client from "../config/db.js";
import { get_all } from "../controllers/courses.controller.js";

const router = express.Router();

router.get("/", get_all);

export default router;
