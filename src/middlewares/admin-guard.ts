import type { NextFunction, Response } from "express";

import type { AuthenticatedRequest } from "../types/authenticated-request.js";

const adminGuard = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  if (req.user.role !== "Admin") {
    res.status(403).json({ message: "Forbidden: admin only" });
    return;
  }

  next();
};

export { adminGuard };
