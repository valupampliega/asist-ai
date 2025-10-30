'use server';

/**
 * @fileOverview AI-powered quiz generator for emergency procedures.
 *
 * This file defines a Genkit flow that generates quiz questions based on
 * provided content related to emergency procedures like CPR, choking, etc.
 *
 * @module src/ai/flows/generate-quiz-questions
 *
 * @exported
 * - `generateQuizQuestions`: A function that generates quiz questions.
 * - `GenerateQuizQuestionsInput`: The input type for the generateQuizQuestions function.
 * - `GenerateQuizQuestionsOutput`: The output type for the generateQuizQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the quiz question generation.
 */
const GenerateQuizQuestionsInputSchema = z.object({
  content: z
    .string()
    .describe(
      'Content from the learning section to generate quiz questions from.'
    ),
  numQuestions: z
    .number()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of quiz questions to generate.'),
});
export type GenerateQuizQuestionsInput = z.infer<
  typeof GenerateQuizQuestionsInputSchema
>;

/**
 * Output schema for the generated quiz questions.
 */
const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The quiz question.'),
      options: z.array(z.string()).describe('The possible answers.'),
      correctAnswer: z.string().describe('The correct answer.'),
    })
  ).describe('An array of quiz questions.'),
});
export type GenerateQuizQuestionsOutput = z.infer<
  typeof GenerateQuizQuestionsOutputSchema
>;

/**
 * Generates quiz questions based on the provided content.
 * @param input The input for generating quiz questions.
 * @returns A promise that resolves to the generated quiz questions.
 */
export async function generateQuizQuestions(
  input: GenerateQuizQuestionsInput
): Promise<GenerateQuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const generateQuizQuestionsPrompt = ai.definePrompt({
  name: 'generateQuizQuestionsPrompt',
  input: {schema: GenerateQuizQuestionsInputSchema},
  output: {schema: GenerateQuizQuestionsOutputSchema},
  prompt: `You are an expert in creating quizzes for emergency procedures.

  Based on the following content, generate {{{numQuestions}}} quiz questions with multiple choice options.
  Each question should have 4 options, with one correct answer.

  Content: {{{content}}}

  Format the output as a JSON object with a 'questions' array. Each object in the array should have the format:
  {
  "question": "The quiz question",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctAnswer": "The correct answer"
  }
  `,
});

const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async input => {
    const {output} = await generateQuizQuestionsPrompt(input);
    return output!;
  }
);
