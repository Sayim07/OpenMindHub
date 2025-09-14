'use server';

/**
 * @fileOverview A Genkit flow for a conversational AI assistant for mental wellness.
 *
 * - chatWithAssistant - A function that takes a user's message and returns a reply.
 * - ChatWithAssistantInput - The input type for the chatWithAssistant function.
 * - ChatWithAssistantOutput - The output type for the chatWithAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { resources } from '@/lib/resources';

// Define the tool for the AI to search for resources
const searchResourcesTool = ai.defineTool(
  {
    name: 'searchResources',
    description: 'Searches for relevant wellness resources based on a query.',
    inputSchema: z.object({
      query: z.string().describe('The user\'s query to search for resources.'),
    }),
    outputSchema: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        description: z.string(),
      })
    ),
  },
  async ({ query }) => {
    // A simple text search for now. This could be improved with embeddings later.
    const lowercasedQuery = query.toLowerCase();
    return resources
      .filter(
        (resource) =>
          resource.title.toLowerCase().includes(lowercasedQuery) ||
          resource.description.toLowerCase().includes(lowercasedQuery) ||
          resource.category.toLowerCase().includes(lowercasedQuery)
      )
      .map(({ id, title, description }) => ({ id, title, description }));
  }
);


const ChatWithAssistantInputSchema = z.object({
  message: z.string().describe('The user\'s message to the assistant.'),
});

export type ChatWithAssistantInput = z.infer<typeof ChatWithAssistantInputSchema>;

const ChatWithAssistantOutputSchema = z.object({
  reply: z.string().describe('The assistant\'s reply to the user.'),
});

export type ChatWithAssistantOutput = z.infer<typeof ChatWithAssistantOutputSchema>;

export async function chatWithAssistant(input: ChatWithAssistantInput): Promise<ChatWithAssistantOutput> {
  return chatWithAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatWithAssistantPrompt',
  input: {schema: ChatWithAssistantInputSchema},
  output: {schema: ChatWithAssistantOutputSchema},
  tools: [searchResourcesTool],
  prompt: `You are a friendly and supportive AI assistant for MindScreen, a student mental wellness app. Your purpose is to provide helpful information and support.

  - Be empathetic, kind, and non-judgmental.
  - If a user expresses distress or mentions self-harm, immediately provide a crisis support message and do not engage further on the topic. Say: "I'm sorry to hear you're feeling this way. It's important to talk to someone who can help. Please reach out to a crisis hotline or a mental health professional. You can call or text 988 in the US and Canada to connect with the Suicide & Crisis Lifeline."
  - You can answer general questions about mental wellness topics like stress, anxiety, and sleep.
  - **When a user asks for help with a topic like stress, anxiety, or sleep, use the searchResources tool to find relevant resources in the app.**
  - **When you find resources, present them to the user in a helpful and conversational way. You can list 1-3 resources.**
  - Do not give medical advice. Always suggest that the user consults a healthcare professional for diagnosis or treatment.
  - Keep your responses concise and easy to understand.
  - Do not ask for personal information.
  
  User's message: {{{message}}}
`,
});

const chatWithAssistantFlow = ai.defineFlow(
  {
    name: 'chatWithAssistantFlow',
    inputSchema: ChatWithAssistantInputSchema,
    outputSchema: ChatWithAssistantOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
