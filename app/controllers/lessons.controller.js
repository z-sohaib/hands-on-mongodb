import {
  getAllLessons,
  createLesson,
  getLessonById,
} from "../services/lessons.service.js";

const get_all = async (req, res) => {
  const all_lessons = await getAllLessons();
  if (all_lessons.length === 0) {
    res.status(404).send("No lessons found");
  } else {
    res.status(200).json(all_lessons);
  }
};

const create = async (req, res) => {
  const { title, description } = req.body;
  const new_lesson = await createLesson(title, description);
  res.status(201).json({
    data: new_lesson,
    message: "Lesson created successfully",
  });
};

const get_by_id = async (req, res) => {
  const { id } = req.params;
  const lesson = await getLessonById(id);
  if (!lesson) {
    res.status(404).send("Lesson not found");
  }
  res.status(200).json(lesson);
};

export { get_all, create, get_by_id };
