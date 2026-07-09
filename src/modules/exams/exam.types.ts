interface Exam {
  id: string;
  courseId: string;
  title: string;
}

interface Question {
  id: string;
  examId: string;
  prompt: string;
}

interface QuestionOption {
  id: string;
  questionId: string;
  content: string;
  isCorrect: boolean;
}

interface ExamAttempt {
  id: string;
  examId: string;
  studentId: string;
  score: number | null;
}

interface StudentAnswer {
  id: string;
  attemptId: string;
  questionId: string;
  selectedOptionId: string | null;
}

export type { Exam, Question, QuestionOption, ExamAttempt, StudentAnswer };
