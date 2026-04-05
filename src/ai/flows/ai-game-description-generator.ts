'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates engaging and concise descriptions for games.
 *
 * - generateGameDescription - A function that handles the AI game description generation process.
 * - GenerateGameDescriptionInput - The input type for the generateGameDescription function.
 * - GenerateGameDescriptionOutput - The return type for the generateGameDescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateGameDescriptionInputSchema = z.object({
  gameTitle: z.string().describe('The title of the game.'),
  gameGenre: z.string().describe('The genre of the game (e.g., RPG, FPS, Puzzle).'),
  gamePlatform: z.string().describe('The platforms the game is available on (e.g., PC, PlayStation, Xbox).'),
  gameSummary: z.string().describe('A brief factual summary or overview of the game.'),
});
export type GenerateGameDescriptionInput = z.infer<typeof GenerateGameDescriptionInputSchema>;

const GenerateGameDescriptionOutputSchema = z.object({
  description: z.string().describe('An engaging and concise description of the game.'),
});
export type GenerateGameDescriptionOutput = z.infer<typeof GenerateGameDescriptionOutputSchema>;

export async function generateGameDescription(input: GenerateGameDescriptionInput): Promise<GenerateGameDescriptionOutput> {
  return generateGameDescriptionFlow(input);
}

const generateGameDescriptionPrompt = ai.definePrompt({
  name: 'generateGameDescriptionPrompt',
  input: { schema: GenerateGameDescriptionInputSchema },
  output: { schema: GenerateGameDescriptionOutputSchema },
  prompt: `You are an expert game reviewer and marketing specialist. Your task is to write an engaging and concise game description (maximum 3 sentences) for the following game.
Focus on highlighting its unique selling points and overall appeal.

Game Title: {{{gameTitle}}}
Genre: {{{gameGenre}}}
Platforms: {{{gamePlatform}}}
Summary: {{{gameSummary}}}

Generate an engaging and concise game description in JSON format, matching the following schema:

```json
{{{json output.schema}}}
```
`,
});

const generateGameDescriptionFlow = ai.defineFlow(
  {
    name: 'generateGameDescriptionFlow',
    inputSchema: GenerateGameDescriptionInputSchema,
    outputSchema: GenerateGameDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await generateGameDescriptionPrompt(input);
    return output!;
  }
);
