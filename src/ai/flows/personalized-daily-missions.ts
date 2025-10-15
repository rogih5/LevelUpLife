'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized daily missions tailored to a user's profile and progress.
 *
 * It includes the following:
 *   - `generateDailyMissions`: An async function that orchestrates the generation of daily missions.
 *   - `DailyMissionsInput`: The TypeScript type definition for the input to the `generateDailyMissions` function.
 *   - `DailyMissionsOutput`: The TypeScript type definition for the output of the `generateDailyMissions` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyMissionsInputSchema = z.object({
  userProfile: z
    .object({
      archetype: z.string().describe('The user archetype (e.g., Warrior, Mage, Explorer).'),
      indoorVsOutdoorPreference: z
        .string()
        .describe('The user preference for indoor or outdoor activities.'),
      fitnessFocus: z.boolean().describe('Whether the user is focused on fitness.'),
      mindfulnessFocus: z.boolean().describe('Whether the user is focused on mindfulness.'),
      level: z.number().describe('The current level of the user.'),
      strength: z.number().describe('The strength attribute of the user.'),
      vitality: z.number().describe('The vitality attribute of the user.'),
      charisma: z.number().describe('The charisma attribute of the user.'),
      intelligence: z.number().describe('The intelligence attribute of the user.'),
      completedMissions: z
        .array(z.string())
        .describe('A list of mission names that the user has completed.'),
    })
    .describe('The profile of the user, including preferences and progress.'),
});
export type DailyMissionsInput = z.infer<typeof DailyMissionsInputSchema>;

const DailyMissionsOutputSchema = z.object({
  mandatoryMission: z
    .string()
    .describe('A mandatory daily mission tailored to the user profile.'),
  optionalMissions: z
    .array(z.string())
    .describe('A list of optional daily missions tailored to the user profile.'),
});
export type DailyMissionsOutput = z.infer<typeof DailyMissionsOutputSchema>;

export async function generateDailyMissions(
  input: DailyMissionsInput
): Promise<DailyMissionsOutput> {
  return generateDailyMissionsFlow(input);
}

const dailyMissionsPrompt = ai.definePrompt({
  name: 'dailyMissionsPrompt',
  input: {schema: DailyMissionsInputSchema},
  output: {schema: DailyMissionsOutputSchema},
  prompt: `You are an AI mission generator that creates daily missions tailored to a user's profile.

  The user profile includes their archetype, preferences, and progress.

  Archetype: {{{userProfile.archetype}}}
  Indoor/Outdoor Preference: {{{userProfile.indoorVsOutdoorPreference}}}
  Fitness Focus: {{#if userProfile.fitnessFocus}}Yes{{else}}No{{/if}}
  Mindfulness Focus: {{#if userProfile.mindfulnessFocus}}Yes{{else}}No{{/if}}
  Level: {{{userProfile.level}}}
  Strength: {{{userProfile.strength}}}
  Vitality: {{{userProfile.vitality}}}
  Charisma: {{{userProfile.charisma}}}
  Intelligence: {{{userProfile.intelligence}}}
  Completed Missions: {{#each userProfile.completedMissions}}{{{this}}}, {{/each}}

  Generate one mandatory mission and three optional missions based on this user profile.
  Ensure that the missions are engaging and help the user level up in real life.
  The response should be a JSON object with the mandatoryMission and optionalMissions fields.
  Do not create missions the user has completed before.
  Ensure the difficulty of missions increases with user level and attributes. For example, a level 1 user should not have a mission that requires them to run a marathon.

  Here's an example output:
  {
    "mandatoryMission": "Complete a 30-minute workout.",
    "optionalMissions": [
      "Meditate for 15 minutes.",
      "Read for 30 minutes.",
      "Practice a skill for 1 hour.",
    ],
  }`,
});

const generateDailyMissionsFlow = ai.defineFlow(
  {
    name: 'generateDailyMissionsFlow',
    inputSchema: DailyMissionsInputSchema,
    outputSchema: DailyMissionsOutputSchema,
  },
  async input => {
    const {output} = await dailyMissionsPrompt(input);
    return output!;
  }
);
