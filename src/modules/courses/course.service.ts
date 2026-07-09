import type { CreateCourseInput, Course } from "./course.types.js";

const listCourses = async (): Promise<Course[]> => {
  return [];
};

const createCourse = async (_payload: CreateCourseInput): Promise<Course> => {
  throw new Error("createCourse not implemented yet");
};

export { createCourse, listCourses };
