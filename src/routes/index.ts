import { Router } from "express";

import categoryRoutes from "../modules/categories/category.routes.js";
import courseRoutes from "../modules/courses/course.routes.js";
import enrollmentRoutes from "../modules/enrollments/enrollment.routes.js";
import examRoutes from "../modules/exams/exam.routes.js";
import lectureRoutes from "../modules/lectures/lecture.routes.js";
import userRoutes from "../modules/users/user.routes.js";

const apiRouter = Router();

apiRouter.use("/courses", courseRoutes);
apiRouter.use("/categories", categoryRoutes);
apiRouter.use("/lectures", lectureRoutes);
apiRouter.use("/enrollments", enrollmentRoutes);
apiRouter.use("/exams", examRoutes);
apiRouter.use("/users", userRoutes);

export { apiRouter };
