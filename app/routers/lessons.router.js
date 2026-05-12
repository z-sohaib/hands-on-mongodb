import express from "express";
import client from "../config/db.js";
import {
  get_all,
  create,
  get_by_id,
} from "../controllers/lessons.controller.js";

const router = express.Router();

router.get("/", get_all);
router.post("/", create);
router.get("/:id", get_by_id);

export default router;
