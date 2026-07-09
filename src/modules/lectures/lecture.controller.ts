import type { Request, Response } from "express";

import { createLecture, listLectures } from "./lecture.service.js";

const getLectures = async (_req: Request, res: Response): Promise<void> => {
  const lectures = await listLectures();
  res.json(lectures);
};

const postLecture = async (req: Request, res: Response): Promise<void> => {
  const lecture = await createLecture(req.body);
  res.status(201).json(lecture);
};

export { getLectures, postLecture };
