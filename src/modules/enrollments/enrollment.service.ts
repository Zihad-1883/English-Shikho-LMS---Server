import type { CreateEnrollmentInput, Enrollment } from "./enrollment.types.js";

const listEnrollments = async (): Promise<Enrollment[]> => {
  return [];
};

const createEnrollment = async (
  _payload: CreateEnrollmentInput,
): Promise<Enrollment> => {
  throw new Error("createEnrollment not implemented yet");
};

export { createEnrollment, listEnrollments };
