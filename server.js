import express from "express";
import cors from "cors";
import coursesRouter from "./app/routers/courses.router.js";

const app = express();

app.use(cors());

app.use("/courses", coursesRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
