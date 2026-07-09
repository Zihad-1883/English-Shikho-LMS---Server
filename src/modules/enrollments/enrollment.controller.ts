import type { Request, Response } from "express";

import { createEnrollment, listEnrollments } from "./enrollment.service.js";

const getEnrollments = async (_req: Request, res: Response): Promise<void> => {
  const enrollments = await listEnrollments();
  res.json(enrollments);
};

const postEnrollment = async (req: Request, res: Response): Promise<void> => {
  const enrollment = await createEnrollment(req.body);
  res.status(201).json(enrollment);
};

export { getEnrollments, postEnrollment };
