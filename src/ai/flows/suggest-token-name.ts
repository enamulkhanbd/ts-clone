'use server';

/**
 * @fileOverview An AI agent for suggesting token names based on token properties and context.
 *
 * - suggestTokenName - A function that suggests a token name.
 * - SuggestTokenNameInput - The input type for the suggestTokenName function.
 * - SuggestTokenNameOutput - The return type for the suggestTokenName function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTokenNameInputSchema = z.object({
  tokenType: z
    .string()
    .describe('The type of the token (e.g., color, spacing, typography).'),
  tokenProperties: z
    .string()
    .describe(
      'The properties of the token, such as value, usage, and context.'
    ),
  styleGuide: z
    .string()
    .optional()
    .describe('The relevant design style guide to adhere to.'),
});

export type SuggestTokenNameInput = z.infer<typeof SuggestTokenNameInputSchema>;

const SuggestTokenNameOutputSchema = z.object({
  suggestedName: z
    .string()
    .describe('The suggested name for the token, based on the input properties and style guide.'),
});

export type SuggestTokenNameOutput = z.infer<typeof SuggestTokenNameOutputSchema>;

export async function suggestTokenName(input: SuggestTokenNameInput): Promise<SuggestTokenNameOutput> {
  return suggestTokenNameFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTokenNamePrompt',
  input: {schema: SuggestTokenNameInputSchema},
  output: {schema: SuggestTokenNameOutputSchema},
  prompt: `You are an expert design token naming assistant. Based on the token type, properties, and the provided style guide, suggest a name for the token.

  Token Type: {{{tokenType}}}
  Token Properties: {{{tokenProperties}}}
  Style Guide: {{{styleGuide}}}

  Suggest a token name that is concise, descriptive, and follows the style guide.`,
});

const suggestTokenNameFlow = ai.defineFlow(
  {
    name: 'suggestTokenNameFlow',
    inputSchema: SuggestTokenNameInputSchema,
    outputSchema: SuggestTokenNameOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
