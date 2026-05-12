import express from "express";
import client from "../config/db.js";
import {
  get_all,
  create,
  get_by_id,
  update,
  delete_by_id,
  add_lesson,
} from "../controllers/courses.controller.js";

const router = express.Router();

router.get("/", get_all);
router.post("/", create);
router.get("/:id", get_by_id);
router.put("/:id", update);
router.delete("/:id", delete_by_id);
router.post("/add/:courseId/:lessonId", add_lesson);

export default router;
