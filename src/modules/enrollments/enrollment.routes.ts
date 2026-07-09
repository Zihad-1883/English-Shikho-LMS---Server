import { Router } from "express";

import { getEnrollments, postEnrollment } from "./enrollment.controller.js";

const enrollmentRouter = Router();

enrollmentRouter.get("/", getEnrollments);
enrollmentRouter.post("/", postEnrollment);

export default enrollmentRouter;
