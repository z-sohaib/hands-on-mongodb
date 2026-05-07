import { getAllCourses } from "../services/courses.service.js";

const get_all = async (req, res) => {
  const all_courses = await getAllCourses();
  if (all_courses.length === 0) {
    res.status(404).send("No courses found");
  } else {
    res.status(200).json(all_courses);
  }
};

export { get_all };
