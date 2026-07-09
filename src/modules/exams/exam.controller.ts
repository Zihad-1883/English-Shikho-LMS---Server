import type { Request, Response } from "express";

import { listAttemptsByStudent } from "./exam-attempt.service.js";
import { listExams } from "./exam.service.js";
import { listQuestionsByExam } from "./question.service.js";

const getExams = async (_req: Request, res: Response): Promise<void> => {
  const exams = await listExams();
  res.json(exams);
};

const getExamQuestions = async (req: Request, res: Response): Promise<void> => {
  const examId = Array.isArray(req.params.examId)
    ? req.params.examId[0]
    : req.params.examId;
  const questions = await listQuestionsByExam(examId ?? "");
  res.json(questions);
};

const getMyExamAttempts = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const attempts = await listAttemptsByStudent("demo-student-id");
  res.json(attempts);
};

export { getExams, getExamQuestions, getMyExamAttempts };
