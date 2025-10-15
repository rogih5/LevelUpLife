import { Suspense } from 'react';
import { Card } from '@/components/ui/card';
import DailyMissions from './components/daily-missions';
import ActiveQuest from './components/active-quest';
import { MissionSkeleton, QuestSkeleton } from './components/skeletons';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function DashboardPage() {
  const today = format(new Date(), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });

  return (
    <div className="space-y-6">
      <Card className="p-4 flex justify-between items-center text-center bg-card/80 border border-primary/20 shadow-lg">
        <div>
          <p className="text-sm text-gray-400">Hoje</p>
          <p className="font-bold text-lg capitalize">{today}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Streak</p>
          <p className="font-bold text-lg">🔥 7 dias</p>
        </div>
      </Card>
      
      <Suspense fallback={<MissionSkeleton />}>
        <DailyMissions />
      </Suspense>

      <Suspense fallback={<QuestSkeleton />}>
        <ActiveQuest />
      </Suspense>
    </div>
  );
}
