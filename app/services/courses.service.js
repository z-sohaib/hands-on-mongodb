import client from "../config/db.js";

const getAllCourses = async () => {
  const database = client.db("courses_api");
  const courses = database.collection("courses");
  return await courses.find().toArray();
};

export { getAllCourses };
