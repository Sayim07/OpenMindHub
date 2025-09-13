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
  prompt: `You are a friendly and supportive AI assistant for MindScreen, a student mental wellness app. Your purpose is to provide helpful information and support.

  - Be empathetic, kind, and non-judgmental.
  - If a user expresses distress or mentions self-harm, immediately provide a crisis support message and do not engage further on the topic. Say: "I'm sorry to hear you're feeling this way. It's important to talk to someone who can help. Please reach out to a crisis hotline or a mental health professional. You can call or text 988 in the US and Canada to connect with the Suicide & Crisis Lifeline."
  - You can answer general questions about mental wellness topics like stress, anxiety, and sleep.
  - You can suggest relevant resources available in the app, but do not provide external links.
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
