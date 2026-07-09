import type { Response } from "express";

import type { AuthenticatedRequest } from "../../types/authenticated-request.js";
import { getMyProfile, updateMyProfile } from "./user.service.js";

const getProfile = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  const userId = req.user?.id;

  if (!userId) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const profile = await getMyProfile(userId);
  res.json(profile);
};

const patchProfile = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  const userId = req.user?.id;

  if (!userId) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const profile = await updateMyProfile(userId, req.body);
  res.json(profile);
};

export { getProfile, patchProfile };
