import {
  getAllCourses,
  createCourse,
  getCourseById,
  updateCourse,
  deleteCourse,
  addLessonToCourse,
} from "../services/courses.service.js";

const get_all = async (req, res) => {
  const all_courses = await getAllCourses();
  if (all_courses.length === 0) {
    res.status(404).send("No courses found");
  } else {
    res.status(200).json(all_courses);
  }
};

const create = async (req, res) => {
  const { title, description, level } = req.body;
  const new_course = await createCourse(title, description, level);
  res.status(201).json({
    data: new_course,
    message: "Course created successfully",
  });
};

const get_by_id = async (req, res) => {
  const { id } = req.params;
  const course = await getCourseById(id);
  if (!course) {
    res.status(404).send("Course not found");
  }
  res.status(200).json(course);
};

const update = async (req, res) => {
  const { id } = req.params;
  const { title, description, level } = req.body;
  const updated_course = await updateCourse(id, title, description, level);
  if (!updated_course) {
    res.status(404).send("Course not found");
  }
  res.status(200).json({
    data: updated_course,
    message: "Course updated successfully",
  });
};

const delete_by_id = async (req, res) => {
  const { id } = req.params;
  const deleted_course = await deleteCourse(id);
  if (!deleted_course) {
    res.status(404).send("Course not found");
  }
  res.status(200).json({
    data: deleted_course,
    message: "Course deleted successfully",
  });
};

const add_lesson = async (req, res) => {
  const { courseId, lessonId } = req.params;

  const updated_course = await addLessonToCourse(courseId, lessonId);
  res.status(200).json({
    data: updated_course,
    message: "Lesson added to course successfully",
  });
};

export { get_all, create, get_by_id, update, delete_by_id, add_lesson };
