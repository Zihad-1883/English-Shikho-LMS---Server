import { Router } from "express";

import { getLectures, postLecture } from "./lecture.controller.js";

const lectureRouter = Router();

lectureRouter.get("/", getLectures);
lectureRouter.post("/", postLecture);

export default lectureRouter;
