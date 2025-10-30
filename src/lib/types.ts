export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};
