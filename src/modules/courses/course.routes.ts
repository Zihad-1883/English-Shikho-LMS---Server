import { Router } from "express";

import { postCourse, getCourses } from "./course.controller.js";

const courseRouter = Router();

courseRouter.get("/", getCourses);
courseRouter.post("/", postCourse);

export default courseRouter;
