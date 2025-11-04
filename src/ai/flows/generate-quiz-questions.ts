'use server';

import {ai} from '@/ai/genkit';
import {
  GenerateQuizQuestionsInputSchema,
  GenerateQuizQuestionsOutputSchema,
  type GenerateQuizQuestionsInput,
  type GenerateQuizQuestionsOutput,
} from '@/lib/types';

export async function generateQuizQuestions(
  input: GenerateQuizQuestionsInput
): Promise<GenerateQuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const generateQuizQuestionsPrompt = ai.definePrompt({
  name: 'generateQuizQuestionsPrompt',
  input: {schema: GenerateQuizQuestionsInputSchema},
  output: {schema: GenerateQuizQuestionsOutputSchema},
  prompt: `You are an expert in creating educational quizzes about first aid procedures, and you MUST generate the quiz in the specified language: {{language}}.

  Your task is to generate {{{numQuestions}}} multiple-choice quiz questions about the topic: **{{{topic}}}**.

  Base your questions strictly on the following content:
  ---
  Content: {{{content}}}
  ---

  **Instructions:**
  1.  All questions and answers must be in **{{language}}**.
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
