'use server';

/**
 * @fileOverview Identifies a student's academic misconceptions and generates recommendations.
 *
 * - academicMisconceptionIdentifier - A function that handles the identification process.
 * - AcademicMisconceptionInput - The input type for the academicMisconceptionIdentifier function.
 * - AcademicMisconceptionOutput - The return type for the academicMisconceptionIdentifier function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AcademicMisconceptionInputSchema = z.object({
  learningHistory: z
    .string()
    .describe(
      'A detailed learning history of the student, including past grades, test scores (STAR, MAP, state exams), and subjects studied.'
    ),
  currentGrade: z.string().describe('The current grade level of the student.'),
  currentSubject: z.string().describe('The subject the student is currently studying.'),
});
export type AcademicMisconceptionInput = z.infer<typeof AcademicMisconceptionInputSchema>;

const AcademicMisconceptionOutputSchema = z.object({
  misconceptionIdentified: z
    .string()
    .describe(
      'A description of the specific academic misconception identified in the student learning history.'
    ),
  recommendations: z
    .string()
    .describe(
      'Targeted recommendations to address the identified misconception, including specific resources or learning strategies.'
    ),
});
export type AcademicMisconceptionOutput = z.infer<typeof AcademicMisconceptionOutputSchema>;

export async function academicMisconceptionIdentifier(
  input: AcademicMisconceptionInput
): Promise<AcademicMisconceptionOutput> {
  return academicMisconceptionIdentifierFlow(input);
}

const prompt = ai.definePrompt({
  name: 'academicMisconceptionPrompt',
  input: {schema: AcademicMisconceptionInputSchema},
  output: {schema: AcademicMisconceptionOutputSchema},
  prompt: `You are an AI expert in identifying academic misconceptions in students.

  Based on the student's learning history, current grade, and subject, identify any specific academic misconceptions that may be hindering their progress.

  Provide targeted recommendations to address these misconceptions.

  Learning History: {{{learningHistory}}}
  Current Grade: {{{currentGrade}}}
  Current Subject: {{{currentSubject}}}

  Misconception Identified:
  Recommendations: `,
});

const academicMisconceptionIdentifierFlow = ai.defineFlow(
  {
    name: 'academicMisconceptionIdentifierFlow',
    inputSchema: AcademicMisconceptionInputSchema,
    outputSchema: AcademicMisconceptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
