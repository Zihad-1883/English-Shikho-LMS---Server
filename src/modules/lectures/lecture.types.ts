interface Lecture {
  id: string;
  courseId: string;
  title: string;
  videoProvider: string;
  videoId: string;
}

interface CreateLectureInput {
  courseId: string;
  title: string;
  videoProvider: string;
  videoId: string;
}

export type { Lecture, CreateLectureInput };
