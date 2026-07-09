import type { NextFunction, Request, RequestHandler, Response } from "express";

type Validator = (input: unknown) => void;

const validate = (validator: Validator): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      validator(req.body);
      next();
    } catch {
      res.status(400).json({ message: "Validation failed" });
    }
  };
};

export { validate };
