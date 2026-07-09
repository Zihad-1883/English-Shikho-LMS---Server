import type { Request } from "express";

type UserRole = "Student" | "Admin";

interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

interface AuthenticatedRequest extends Request {
  user?: AuthUser;
}

export type { AuthUser, AuthenticatedRequest, UserRole };
