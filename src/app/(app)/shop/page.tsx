import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const premiumFeatures = [
    "Sem Anúncios",
    "+50% Bônus de EXP",
    "Missões Exclusivas",
    "Análise de Progresso Avançada"
];

export default function ShopPage() {
    return (
        <div className="flex flex-col items-center justify-center h-full">
            <Card className="max-w-sm text-center bg-card/80 border border-accent shadow-glow-accent">
                <CardHeader>
                    <CardTitle className="text-3xl font-headline text-accent">👑 LEVEL UP PREMIUM</CardTitle>
                    <CardDescription className="text-gray-300 !mt-2">Desbloqueie todo o seu potencial.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-4xl font-bold">R$9,99<span className="text-base font-normal text-gray-400">/mês</span></p>
                    <ul className="text-left space-y-2 text-gray-200">
                        {premiumFeatures.map(feature => (
                            <li key={feature} className="flex items-center gap-3">
                                <Check className="w-5 h-5 text-accent" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-glow-accent">Assinar Agora</Button>
                    <Button variant="link" className="text-gray-500">Talvez depois</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
