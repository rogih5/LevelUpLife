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
    .describe('Uma missão diária obrigatória adaptada ao perfil do usuário.'),
  optionalMissions: z
    .array(z.string())
    .describe('Uma lista de missões diárias opcionais adaptadas ao perfil do usuário.'),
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
  prompt: `Você é um gerador de missões de IA que cria missões diárias personalizadas para o perfil de um usuário.

  O perfil do usuário inclui seu arquétipo, preferências e progresso.

  Arquétipo: {{{userProfile.archetype}}}
  Preferência Indoor/Outdoor: {{{userProfile.indoorVsOutdoorPreference}}}
  Foco em Fitness: {{#if userProfile.fitnessFocus}}Sim{{else}}Não{{/if}}
  Foco em Mindfulness: {{#if userProfile.mindfulnessFocus}}Sim{{else}}Não{{/if}}
  Nível: {{{userProfile.level}}}
  Força: {{{userProfile.strength}}}
  Vitalidade: {{{userProfile.vitality}}}
  Carisma: {{{userProfile.charisma}}}
  Inteligência: {{{userProfile.intelligence}}}
  Missões Concluídas: {{#each userProfile.completedMissions}}{{{this}}}, {{/each}}

  Gere uma missão obrigatória e três missões opcionais com base neste perfil de usuário.
  Certifique-se de que as missões sejam envolventes e ajudem o usuário a subir de nível na vida real.
  A resposta deve ser um objeto JSON com os campos mandatoryMission e optionalMissions.
  Não crie missões que o usuário já tenha concluído.
  Garanta que a dificuldade das missões aumente com o nível e os atributos do usuário. Por exemplo, um usuário de nível 1 não deve ter uma missão que exija que ele corra uma maratona.
  O resultado deve estar no formato JSON em português.

  Aqui está um exemplo de saída:
  {
    "mandatoryMission": "Complete um treino de 30 minutos.",
    "optionalMissions": [
      "Medite por 15 minutos.",
      "Leia por 30 minutos.",
      "Pratique uma habilidade por 1 hora.",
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
