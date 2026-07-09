import type { Request, Response } from "express";

import { createCourse, listCourses } from "./course.service.js";

const getCourses = async (_req: Request, res: Response): Promise<void> => {
  const courses = await listCourses();
  res.json(courses);
};

const postCourse = async (req: Request, res: Response): Promise<void> => {
  const course = await createCourse(req.body);
  res.status(201).json(course);
};

export { getCourses, postCourse };
