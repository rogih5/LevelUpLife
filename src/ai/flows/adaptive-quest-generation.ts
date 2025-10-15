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
  questName: z.string().describe('O nome da missão gerada.'),
  questDescription: z.string().describe('A descrição da missão gerada.'),
  difficulty: z.string().describe('O nível de dificuldade da missão (ex: Fácil, Médio, Difícil).'),
  reward: z.string().describe('A recompensa por completar a missão (ex: +30 EXP).'),
  attributeFocus: z.string().describe('O atributo no qual a missão se foca (ex: Força, Vitalidade, Carisma).'),
});
export type AdaptiveQuestOutput = z.infer<typeof AdaptiveQuestOutputSchema>;

export async function generateAdaptiveQuest(input: AdaptiveQuestInput): Promise<AdaptiveQuestOutput> {
  return adaptiveQuestFlow(input);
}

const adaptiveQuestPrompt = ai.definePrompt({
  name: 'adaptiveQuestPrompt',
  input: {schema: AdaptiveQuestInputSchema},
  output: {schema: AdaptiveQuestOutputSchema},
  prompt: `Você é um gerador de missões de IA para um aplicativo de gamificação de melhoria de vida. Gere uma missão adaptada ao nível, preferências e atributo de foco do usuário.

Nível do Usuário: {{{userLevel}}}
Preferências do Usuário: {{{userPreferences}}}
Taxa de Conclusão do Usuário: {{{completionRate}}}
Foco do Atributo: {{{attributeFocus}}}

Considere as preferências do usuário e a taxa de conclusão para ajustar a dificuldade e o foco da missão. Se a taxa de conclusão for baixa, crie uma missão mais fácil. Se a taxa de conclusão for alta, gere uma missão mais desafiadora.

Garanta que a missão esteja alinhada com o foco do atributo especificado. Concentre-se em criar missões que ajudem os usuários a se aprimorarem.

A missão deve ser divertida, envolvente e apropriada para o nível do usuário.

O resultado deve estar no formato JSON em português.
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
