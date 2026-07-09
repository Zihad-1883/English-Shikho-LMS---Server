interface Category {
  id: string;
  name: string;
}

interface CreateCategoryInput {
  name: string;
}

export type { Category, CreateCategoryInput };
