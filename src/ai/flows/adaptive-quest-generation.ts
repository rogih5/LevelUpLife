'use server';

/**
 * @fileOverview A flow for generating adaptive quests based on user progression.
 *
 * - generateAdaptiveQuest - A function that generates a quest adjusted to the user's current level and engagement.
 * - AdaptiveQuestInput - The input type for the generateAdaptiveQuest function, including user level and preferences.
 * - AdaptiveQuestOutput - The return type for the generateAdaptiveQuest function, containing the quest details.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveQuestInputSchema = z.object({
  userLevel: z.number().describe('The current level of the user.'),
  userPreferences: z.string().describe('The user preferences, such as indoor vs. outdoor activities.'),
  completionRate: z.number().describe('The rate that the user completes quests, expressed as a decimal between 0 and 1'),
  attributeFocus: z.string().describe('The attribute the quest should focus on (e.g., Strength, Vitality, Charisma).'),
});
export type AdaptiveQuestInput = z.infer<typeof AdaptiveQuestInputSchema>;

const AdaptiveQuestOutputSchema = z.object({
  questName: z.string().describe('The name of the generated quest.'),
  questDescription: z.string().describe('A description of the generated quest.'),
  difficulty: z.string().describe('The difficulty level of the quest (e.g., Easy, Medium, Hard).'),
  reward: z.string().describe('The reward for completing the quest (e.g., +30 EXP).'),
  attributeFocus: z.string().describe('The attribute the quest focuses on (e.g., Strength, Vitality, Charisma).'),
});
export type AdaptiveQuestOutput = z.infer<typeof AdaptiveQuestOutputSchema>;

export async function generateAdaptiveQuest(input: AdaptiveQuestInput): Promise<AdaptiveQuestOutput> {
  return adaptiveQuestFlow(input);
}

const adaptiveQuestPrompt = ai.definePrompt({
  name: 'adaptiveQuestPrompt',
  input: {schema: AdaptiveQuestInputSchema},
  output: {schema: AdaptiveQuestOutputSchema},
  prompt: `You are an AI quest generator for a gamified life improvement app. Generate a quest tailored to the user's level, preferences, and focus attribute.

User Level: {{{userLevel}}}
User Preferences: {{{userPreferences}}}
User Completion Rate: {{{completionRate}}}
Attribute Focus: {{{attributeFocus}}}

Consider the user's preferences and completion rate to adjust the quest's difficulty and focus. If the completion rate is low, create a quest that is easier. If the completion rate is high, generate a quest that is more challenging.

Ensure the quest aligns with the specified attribute focus. Focus on making quests that helps users improve themselves.

Quest should be fun, engaging, and appropriate for the user's level.

Output should be in JSON format.
`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const adaptiveQuestFlow = ai.defineFlow(
  {
    name: 'adaptiveQuestFlow',
    inputSchema: AdaptiveQuestInputSchema,
    outputSchema: AdaptiveQuestOutputSchema,
  },
  async input => {
    const {output} = await adaptiveQuestPrompt(input);
    return output!;
  }
);
