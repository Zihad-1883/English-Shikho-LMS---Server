import { Router } from "express";

import {
  getExamQuestions,
  getExams,
  getMyExamAttempts,
} from "./exam.controller.js";

const examRouter = Router();

examRouter.get("/", getExams);
examRouter.get("/:examId/questions", getExamQuestions);
examRouter.get("/my/attempts", getMyExamAttempts);

export default examRouter;
