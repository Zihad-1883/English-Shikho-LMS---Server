interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
}

interface CreateEnrollmentInput {
  studentId: string;
  courseId: string;
}

export type { Enrollment, CreateEnrollmentInput };
