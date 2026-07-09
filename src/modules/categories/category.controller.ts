import type { Request, Response } from "express";

import { createCategory, listCategories } from "./category.service.js";

const getCategories = async (_req: Request, res: Response): Promise<void> => {
  const categories = await listCategories();
  res.json(categories);
};

const postCategory = async (req: Request, res: Response): Promise<void> => {
  const category = await createCategory(req.body);
  res.status(201).json(category);
};

export { getCategories, postCategory };
