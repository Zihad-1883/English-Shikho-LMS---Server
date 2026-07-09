import type { CreateLectureInput, Lecture } from "./lecture.types.js";

const listLectures = async (): Promise<Lecture[]> => {
  return [];
};

const createLecture = async (
  _payload: CreateLectureInput,
): Promise<Lecture> => {
  throw new Error("createLecture not implemented yet");
};

export { createLecture, listLectures };
