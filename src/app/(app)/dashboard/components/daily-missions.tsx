import { generateDailyMissions, DailyMissionsInput } from '@/ai/flows/personalized-daily-missions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Swords } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const mockUserInput: DailyMissionsInput = {
  userProfile: {
    archetype: 'Warrior',
    indoorVsOutdoorPreference: 'outdoor',
    fitnessFocus: true,
    mindfulnessFocus: false,
    level: 5,
    strength: 20,
    vitality: 15,
    charisma: 10,
    intelligence: 8,
    completedMissions: ["Correr 1km"],
  },
};

function MissionCard({ title, description, isMandatory }: { title: string; description: string, isMandatory: boolean }) {
  return (
    <Card className="bg-card/80 border-l-4 border-primary shadow-lg transition-transform hover:scale-[1.02]">
      <CardHeader>
        <CardTitle as="h2" className="flex items-center gap-2 text-lg">
          {isMandatory ? <Swords className="text-primary" /> : <Star className="text-yellow-400" />}
          [{isMandatory ? "OBRIGATÓRIO" : "OPCIONAL"}] {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
        <div className="mt-4">
          <p className="text-sm text-muted-foreground">Progresso: 30%</p>
          <Progress value={30} className="h-2.5 mt-1 [&>*]:progress-fill" />
        </div>
        <Button className="w-full mt-4 btn-primary">Completar</Button>
      </CardContent>
    </Card>
  );
}


export default async function DailyMissions() {
    let missions;
    try {
        missions = await generateDailyMissions(mockUserInput);
    } catch (error) {
        console.error("Failed to generate daily missions:", error);
        return (
            <Card className="bg-destructive/20 border-l-4 border-destructive p-4">
                <CardHeader>
                    <CardTitle>Erro ao Carregar Missões</CardTitle>
                    <CardDescription>Não foi possível gerar suas missões diárias no momento. Tente novamente mais tarde.</CardDescription>
                </CardHeader>
            </Card>
        );
    }

    if (!missions) {
        return (
            <Card className="bg-destructive/20 border-l-4 border-destructive p-4">
                <CardHeader>
                    <CardTitle>Erro ao Carregar Missões</CardTitle>
                    <CardDescription>Não foi possível gerar suas missões diárias no momento. Tente novamente mais tarde.</CardDescription>
                </CardHeader>
            </Card>
        );
    }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-primary font-headline">Missões Diárias</h2>
      <div className="space-y-4">
        <MissionCard title="Missão Principal" description={missions.mandatoryMission} isMandatory={true} />
        {missions.optionalMissions.map((mission, index) => (
          <MissionCard key={index} title={`Missão Opcional ${index + 1}`} description={mission} isMandatory={false} />
        ))}
      </div>
    </div>
  );
}
