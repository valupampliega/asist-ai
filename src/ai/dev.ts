import { config } from 'dotenv';
config();

import '@/ai/flows/generate-quiz-questions.ts';
import '@/ai/flows/emergency-instructions-from-prompt.ts';
import '@/ai/flows/text-to-speech.ts';
import '@/ai/flows/find-nearby-hospitals.ts';
import '@/ai/flows/classify-emergency.ts';
