import { Router } from "express";

import { getCategories, postCategory } from "./category.controller.js";

const categoryRouter = Router();

categoryRouter.get("/", getCategories);
categoryRouter.post("/", postCategory);

export default categoryRouter;
