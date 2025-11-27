'use server';
/**
 * @fileOverview Generates a personalized learning path for a student based on their academic history and identified misconceptions.
 *
 * - generatePersonalizedLearningPath - A function that generates a personalized learning path.
 * - PersonalizedLearningPathInput - The input type for the generatePersonalizedLearningPath function.
 * - PersonalizedLearningPathOutput - The return type for the generatePersonalizedLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  academicHistory: z
    .string()
    .describe('The student\'s academic history, including past grades and test scores.'),
  identifiedMisconceptions: z
    .string()
    .describe('A list of identified academic misconceptions hindering the student\'s progress.'),
  studentPace: z
    .string()
    .describe('The preferred learning pace of the student (e.g., fast, medium, slow).'),
});
export type PersonalizedLearningPathInput = z.infer<typeof PersonalizedLearningPathInputSchema>;

const PersonalizedLearningPathOutputSchema = z.object({
  learningPath: z.string().describe('A personalized learning path tailored to the student\'s needs.'),
});
export type PersonalizedLearningPathOutput = z.infer<typeof PersonalizedLearningPathOutputSchema>;

export async function generatePersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `You are an expert learning path generator.

  Based on the student's academic history, identified misconceptions, and preferred learning pace, generate a personalized learning path that addresses the misconceptions and adapts to the student's pace.

  Academic History: {{{academicHistory}}}
  Identified Misconceptions: {{{identifiedMisconceptions}}}
  Student Pace: {{{studentPace}}}

  The learning path should be clear, concise, and easy to follow. It should include specific steps and resources that the student can use to improve their understanding of the subject matter.
  It should incorporate AVID-style success strategies, such as time management, study skills, and career & college prep.
  The learning path should be formatted in markdown.
  `,
});

const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
