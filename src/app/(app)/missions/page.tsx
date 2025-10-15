import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, XCircle, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { missionHistory } from '@/lib/data';
import MissionCharts from './components/mission-charts';

export default function MissionsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-center font-headline text-primary">Histórico de Missões</h1>

            <div className="space-y-3">
                {missionHistory.map((mission, index) => (
                    <Card key={index} className={cn(
                        "p-4 flex justify-between items-center border-l-4 bg-card/80",
                        mission.status === 'completed' ? "border-accent" : "border-destructive"
                    )}>
                        <div>
                            <p className="text-sm text-gray-400">{mission.date}</p>
                            <div className="flex items-center gap-2">
                                {mission.status === 'completed' ? <CheckCircle2 className="w-5 h-5 text-accent" /> : <XCircle className="w-5 h-5 text-destructive" />}
                                <p className="font-bold">{mission.description}</p>
                            </div>
                        </div>
                        <p className={cn(
                            "font-bold flex items-center gap-1",
                             mission.status === 'completed' ? "text-accent" : "text-destructive"
                        )}>
                            {mission.exp} {mission.status === 'completed' && <Star className="w-4 h-4" />}
                        </p>
                    </Card>
                ))}
            </div>

            <MissionCharts />
        </div>
    );
}
