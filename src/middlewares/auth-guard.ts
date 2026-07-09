import type { NextFunction, Request, Response } from "express";

import type { AuthenticatedRequest } from "../types/authenticated-request.js";

const authGuard = (req: Request, res: Response, next: NextFunction): void => {
  const request = req as AuthenticatedRequest;

  if (!request.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  next();
};

export { authGuard };
