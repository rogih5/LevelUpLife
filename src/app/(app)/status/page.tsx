import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { attributes } from '@/lib/data';
import { Swords, HeartPulse, Smile, BrainCircuit } from 'lucide-react';
import StatusCharts from './components/status-charts';

const iconMap = {
    "Força": <Swords className="w-8 h-8 text-primary" />,
    "Vitalidade": <HeartPulse className="w-8 h-8 text-primary" />,
    "Carisma": <Smile className="w-8 h-8 text-primary" />,
    "Inteligência": <BrainCircuit className="w-8 h-8 text-primary" />,
};

function AttributeCard({ name, value, change }: { name: keyof typeof iconMap, value: number, change: string }) {
    return (
        <Card className="p-4 text-center bg-card/80 border border-primary/20 shadow-lg transition-transform hover:scale-105 hover:shadow-glow-primary">
            <div className="flex justify-center items-center mb-2">
                {iconMap[name]}
            </div>
            <p className="font-bold text-lg font-headline">{name}</p>
            <p className="text-4xl font-bold text-accent">{value}</p>
            <p className="text-sm text-gray-400">{change}</p>
        </Card>
    )
}


export default function StatusPage() {
    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold text-center font-headline text-primary">Status Completo</h1>
            
            <Tabs defaultValue="attributes" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-card border border-primary/20">
                    <TabsTrigger value="attributes" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">Atributos</TabsTrigger>
                    <TabsTrigger value="inventory" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">Inventário</TabsTrigger>
                </TabsList>

                <TabsContent value="attributes" className="mt-6">
                    <div className="grid grid-cols-2 gap-4">
                        {attributes.map(attr => (
                            <AttributeCard key={attr.name} name={attr.name as keyof typeof iconMap} value={attr.value} change={attr.change} />
                        ))}
                    </div>
                    <div className="mt-6">
                       <StatusCharts />
                    </div>
                </TabsContent>

                <TabsContent value="inventory" className="mt-6">
                    <Card className="p-8 text-center bg-card/80 border border-primary/20">
                        <h3 className="text-xl font-bold">Inventário Vazio</h3>
                        <p className="text-muted-foreground mt-2">Complete missões para ganhar itens colecionáveis!</p>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
