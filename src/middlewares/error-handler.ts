import type { NextFunction, Request, Response } from "express";

type ApiError = Error & {
  statusCode?: number;
};

const errorHandler = (
  err: ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const statusCode = err.statusCode ?? 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    message,
  });
};

export { errorHandler };
