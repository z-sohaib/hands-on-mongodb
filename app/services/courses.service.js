import CourseModel from "../models/course.model.js";
import LessonModel from "../models/lesson.model.js";

const getAllCourses = async () => {
  return await CourseModel.find();
};

const createCourse = async (title, description, level) => {
  // const new_course = CourseModel.create({
  // title,
  // description,
  // level,
  // })
  const new_course = new CourseModel({
    title, // equivalent to title: title
    description,
    level,
  });
  return await new_course.save();
};

const getCourseById = async (id) => {
  return await CourseModel.findById(id).populate(
    "lessons",
    "title description",
  );
};

const updateCourse = async (id, title, description, level) => {
  return await CourseModel.findByIdAndUpdate(
    id,
    {
      title,
      description,
      level,
    },
    { new: true },
  );
};

const deleteCourse = async (id) => {
  return await CourseModel.findByIdAndDelete(id);
};

const addLessonToCourse = async (courseId, lessonId) => {
  const course = await CourseModel.findById(courseId);
  if (!course) {
    throw new Error("Course not found");
  }

  const lesson = await LessonModel.findById(lessonId);
  if (!lesson) {
    throw new Error("Lesson not found");
  }

  const updated_course = await CourseModel.findByIdAndUpdate(
    courseId,
    {
      $push: { lessons: lessonId },
    },
    { new: true },
  );
  return updated_course;
};

export {
  getAllCourses,
  createCourse,
  getCourseById,
  updateCourse,
  deleteCourse,
  addLessonToCourse,
};
