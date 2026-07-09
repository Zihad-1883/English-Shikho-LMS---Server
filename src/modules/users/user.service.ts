import type { UpdateProfileInput, UserProfile } from "./user.types.js";

const getMyProfile = async (_userId: string): Promise<UserProfile> => {
  throw new Error("getMyProfile not implemented yet");
};

const updateMyProfile = async (
  _userId: string,
  _payload: UpdateProfileInput,
): Promise<UserProfile> => {
  throw new Error("updateMyProfile not implemented yet");
};

export { getMyProfile, updateMyProfile };
