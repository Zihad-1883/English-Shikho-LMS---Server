import type { Category, CreateCategoryInput } from "./category.types.js";

const listCategories = async (): Promise<Category[]> => {
  return [];
};

const createCategory = async (
  _payload: CreateCategoryInput,
): Promise<Category> => {
  throw new Error("createCategory not implemented yet");
};

export { createCategory, listCategories };
