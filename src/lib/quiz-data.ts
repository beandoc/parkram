export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

export type Quiz = {
  lessonId: string;
  questions: QuizQuestion[];
};
