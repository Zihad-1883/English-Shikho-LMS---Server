import { Router } from "express";

import { authGuard } from "../../middlewares/auth-guard.js";
import { getProfile, patchProfile } from "./user.controller.js";

const userRouter = Router();

userRouter.get("/me", authGuard, getProfile);
userRouter.patch("/me", authGuard, patchProfile);

export default userRouter;
