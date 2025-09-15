'use server';

/**
 * @fileOverview This file defines a Genkit flow that suggests order substitutions
 *  for unavailable items based on customer comments and date.
 *
 * @interface SuggestOrderSubstitutionsInput - The input type for the suggestOrderSubstitutions function.
 * @interface SuggestOrderSubstitutionsOutput - The output type for the suggestOrderSubstitutions function.
 * @function suggestOrderSubstitutions - The main function to suggest order substitutions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOrderSubstitutionsInputSchema = z.object({
  unavailableItems: z
    .array(z.string())
    .describe('A list of items that are unavailable on the selected date.'),
  customerComments: z
    .string()
    .describe(
      'Any additional comments or preferences provided by the customer regarding their order.'
    ),
  orderDate: z.string().describe('The date for which the order is being placed.'),
});
export type SuggestOrderSubstitutionsInput = z.infer<
  typeof SuggestOrderSubstitutionsInputSchema
>;

const SuggestOrderSubstitutionsOutputSchema = z.object({
  suggestedSubstitutions: z
    .array(z.string())
    .describe(
      'A list of suggested substitutions for the unavailable items, considering customer comments and order date.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the suggested substitutions, explaining why each item is a suitable alternative.'
    ),
});
export type SuggestOrderSubstitutionsOutput = z.infer<
  typeof SuggestOrderSubstitutionsOutputSchema
>;

export async function suggestOrderSubstitutions(
  input: SuggestOrderSubstitutionsInput
): Promise<SuggestOrderSubstitutionsOutput> {
  return suggestOrderSubstitutionsFlow(input);
}

const suggestOrderSubstitutionsPrompt = ai.definePrompt({
  name: 'suggestOrderSubstitutionsPrompt',
  input: {schema: SuggestOrderSubstitutionsInputSchema},
  output: {schema: SuggestOrderSubstitutionsOutputSchema},
  prompt: `You are an expert bakery assistant helping customers find suitable substitutions for items that are unavailable on a specific date.

  The customer has the following preferences and comments regarding their order: {{{customerComments}}}
  The order is for: {{{orderDate}}}
  The following items are unavailable: {{#each unavailableItems}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Suggest substitutions that closely match the customer's preferences and the context of their order. Provide clear reasoning for each suggested substitution.
  Ensure that the suggested substitutions are relevant to a bakery and sweets context.
  `, // Added Handlebars syntax to iterate through unavailableItems array
});

const suggestOrderSubstitutionsFlow = ai.defineFlow(
  {
    name: 'suggestOrderSubstitutionsFlow',
    inputSchema: SuggestOrderSubstitutionsInputSchema,
    outputSchema: SuggestOrderSubstitutionsOutputSchema,
  },
  async input => {
    const {output} = await suggestOrderSubstitutionsPrompt(input);
    return output!;
  }
);
