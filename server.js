import express from "express";
import cors from "cors";
import connectDB from "./app/config/db.js";
import coursesRouter from "./app/routers/courses.router.js";
import lessonsRouter from "./app/routers/lessons.router.js";
import usersRouter from "./app/routers/users.router.js";

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/courses", coursesRouter);
app.use("/lessons", lessonsRouter);
app.use("/users", usersRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
