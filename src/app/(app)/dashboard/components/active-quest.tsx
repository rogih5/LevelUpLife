import { generateAdaptiveQuest, AdaptiveQuestInput } from '@/ai/flows/adaptive-quest-generation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dice5, Zap } from 'lucide-react';

const mockQuestInput: AdaptiveQuestInput = {
    userLevel: 5,
    userPreferences: 'outdoor activities, reading',
    completionRate: 0.8,
    attributeFocus: 'Intelligence',
};

export default async function ActiveQuest() {
    let quest;
    try {
        quest = await generateAdaptiveQuest(mockQuestInput);
    } catch (error) {
        console.error("Failed to generate adaptive quest:", error);
        return (
             <Card className="bg-destructive/20 border-l-4 border-destructive p-4">
                <CardHeader>
                    <CardTitle>Erro ao Carregar Quest</CardTitle>
                    <CardDescription>Não foi possível gerar sua quest no momento. Tente novamente mais tarde.</CardDescription>
                </CardHeader>
            </Card>
        );
    }
    
    if (!quest) {
        return (
            <Card className="bg-destructive/20 border-l-4 border-destructive p-4">
               <CardHeader>
                   <CardTitle>Erro ao Carregar Quest</CardTitle>
                   <CardDescription>Não foi possível gerar sua quest no momento. Tente novamente mais tarde.</CardDescription>
               </CardHeader>
           </Card>
       );
    }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-primary font-headline">Quest Ativa</h2>
      <Card className="bg-card/80 border-l-4 border-yellow-400 shadow-lg transition-transform hover:scale-[1.02]">
        <CardHeader>
          <CardTitle as="h2" className="flex items-center gap-2 text-yellow-400">
            <Dice5 />
            {quest.questName} - Rank {quest.difficulty.charAt(0)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{quest.questDescription}</CardDescription>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-sm">
          <span className="flex items-center gap-1 font-semibold text-accent">
            <Zap className="w-4 h-4" /> Recompensa: {quest.reward}
          </span>
          <span className="font-bold text-lg text-primary">Timer: 14:32</span>
        </CardFooter>
      </Card>
    </div>
  );
}
