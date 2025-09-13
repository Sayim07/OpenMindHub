'use server';

import { recommendSimilarResources, type RecommendSimilarResourcesInput, type RecommendSimilarResourcesOutput } from '@/ai/flows/recommend-similar-resources';
import { chatWithAssistant, type ChatWithAssistantInput, type ChatWithAssistantOutput } from '@/ai/flows/chat-with-assistant';
import { resources } from '@/lib/resources';

export async function getRecommendations(input: RecommendSimilarResourcesInput): Promise<RecommendSimilarResourcesOutput> {
  try {
    const recommendations = await recommendSimilarResources(input);
    
    // The AI might return hallucinated resource IDs. 
    // We will attempt to match them with our existing resources by title for a better UX.
    // If not found, we'll still display the AI's generated title and description.
    const enrichedRecommendations = recommendations.map(rec => {
      const found = resources.find(r => r.title.toLowerCase() === rec.title.toLowerCase() && r.id !== input.currentResourceId);
      return {
        ...rec,
        resourceId: found ? found.id : `#${rec.resourceId}`, // Use real ID if found, otherwise an anchor
      };
    });

    // We'll also add some actual similar resources from our list based on category as a fallback/enhancement.
    const currentResource = resources.find(r => r.id === input.currentResourceId);
    if (currentResource) {
      const categoryMatches = resources.filter(r => r.category === currentResource.category && r.id !== currentResource.id);
      categoryMatches.forEach(match => {
        // Avoid duplicates from AI
        if (!enrichedRecommendations.some(rec => rec.title === match.title)) {
          enrichedRecommendations.push({
            resourceId: match.id,
            title: match.title,
            description: match.description,
            similarityScore: 0.85, // Assign a high score for direct category match
          });
        }
      });
    }

    return enrichedRecommendations.slice(0, 3); // Limit to 3 recommendations
  } catch (error) {
    console.error('Error fetching AI recommendations:', error);
    // Return an empty array on failure
    return [];
  }
}

export async function getChatbotResponse(input: ChatWithAssistantInput): Promise<ChatWithAssistantOutput> {
  try {
    const response = await chatWithAssistant(input);
    return response;
  } catch (error) {
    console.error('Error getting chatbot response:', error);
    return { reply: "I'm sorry, I encountered an error. Please try again later." };
  }
}
