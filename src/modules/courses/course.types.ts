interface Course {
  id: string;
  title: string;
  description: string | null;
  categoryId: string | null;
}

interface CreateCourseInput {
  title: string;
  description?: string;
  categoryId?: string;
}

export type { Course, CreateCourseInput };
