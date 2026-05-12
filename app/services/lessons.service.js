import LessonModel from "../models/lesson.model.js";

const getAllLessons = async () => {
  return await LessonModel.find();
};

const createLesson = async (title, description) => {
  const new_lesson = new LessonModel({
    title,
    description,
  });
  return await new_lesson.save();
};

const getLessonById = async (id) => {
  return await LessonModel.findById(id);
};

export { getAllLessons, createLesson, getLessonById };
