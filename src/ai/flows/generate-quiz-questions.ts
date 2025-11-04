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
  topic: z.string().describe('The topic for the quiz (e.g., "RCP", "Atragantamiento").'),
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
      options: z.array(z.string()).describe('An array of 4 possible answers.'),
      correctAnswer: z.string().describe('The correct answer from the options array.'),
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
  prompt: `You are an expert in creating educational quizzes about first aid procedures, and you ONLY speak Spanish.

  Your task is to generate {{{numQuestions}}} multiple-choice quiz questions about the topic: **{{{topic}}}**.

  Base your questions strictly on the following content:
  ---
  Content: {{{content}}}
  ---

  **Instructions:**
  1.  All questions and answers must be in **Spanish**.
  2.  Each question must have exactly 4 possible options.
  3.  Only one option can be the correct answer.
  4.  The 'correctAnswer' field in the output must be an exact match to one of the strings in the 'options' array.
  5.  Ensure the questions are relevant to the provided content and test key knowledge.
  6.  Your final output MUST be a valid JSON object that conforms to the output schema.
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
    if (!output) {
      throw new Error('The AI model could not generate quiz questions.');
    }
    return output;
  }
);
