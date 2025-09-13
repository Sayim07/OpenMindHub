'use server';

/**
 * @fileOverview This file defines a Genkit flow to recommend similar resources based on the content of a given resource.
 *
 * - recommendSimilarResources - A function that takes resource content as input and returns a list of similar resource recommendations.
 * - RecommendSimilarResourcesInput - The input type for the recommendSimilarResources function.
 * - RecommendSimilarResourcesOutput - The output type for the recommendSimilarResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSimilarResourcesInputSchema = z.object({
  resourceContent: z
    .string()
    .describe('The text content of the resource for which to find similar resources.'),
  currentResourceId: z.string().optional().describe('The ID of the current resource.'),
});

export type RecommendSimilarResourcesInput = z.infer<typeof RecommendSimilarResourcesInputSchema>;

const RecommendSimilarResourcesOutputSchema = z.array(
  z.object({
    resourceId: z.string().describe('The ID of the recommended resource.'),
    title: z.string().describe('The title of the recommended resource.'),
    description: z.string().describe('A short description of the recommended resource.'),
    similarityScore: z.number().describe('The similarity score between the input resource and the recommended resource.'),
  })
);

export type RecommendSimilarResourcesOutput = z.infer<typeof RecommendSimilarResourcesOutputSchema>;

export async function recommendSimilarResources(input: RecommendSimilarResourcesInput): Promise<RecommendSimilarResourcesOutput> {
  return recommendSimilarResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendSimilarResourcesPrompt',
  input: {schema: RecommendSimilarResourcesInputSchema},
  output: {schema: RecommendSimilarResourcesOutputSchema},
  prompt: `You are an AI assistant specializing in recommending similar resources based on content.

  Given the content of a resource, your task is to identify and recommend other resources that are similar in topic and content.
  Each resource object in the output should contain resourceId, title, description, and a similarityScore (0-1).
  Do not recommend the current resource if its ID is {{{currentResourceId}}}.

  Resource Content: {{{resourceContent}}}

  Please provide your recommendations in JSON format.
`,
});

const recommendSimilarResourcesFlow = ai.defineFlow(
  {
    name: 'recommendSimilarResourcesFlow',
    inputSchema: RecommendSimilarResourcesInputSchema,
    outputSchema: RecommendSimilarResourcesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
