'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';

const questions = [
    {
        id: 'archetype',
        title: 'Qual o seu arquétipo?',
        description: 'Isso definirá seus atributos iniciais.',
        options: ['Guerreiro (Foco em Força)', 'Mago (Foco em Inteligência)', 'Explorador (Foco em Vitalidade)'],
    },
    {
        id: 'preference',
        title: 'Você prefere atividades...',
        description: 'Suas missões serão adaptadas a isso.',
        options: ['Indoor (em casa/academia)', 'Outdoor (ao ar livre)'],
    },
    {
        id: 'focus',
        title: 'Qual seu maior foco agora?',
        description: 'Onde você mais quer evoluir?',
        options: ['Fitness e Corpo', 'Mente e Conhecimento', 'Social e Carisma'],
    }
];

export default function OnboardingPage() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const router = useRouter();

    const currentQuestion = questions[step];
    const progress = ((step + 1) / questions.length) * 100;

    const handleNext = () => {
        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            // Onboarding complete, redirect to dashboard
            router.push('/dashboard');
        }
    };
    
    const handleSelect = (value: string) => {
        setAnswers(prev => ({...prev, [currentQuestion.id]: value }));
    }

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <Card className="w-full max-w-md bg-card/80 border border-primary/20 shadow-lg">
                <CardHeader>
                    <Progress value={progress} className="mb-4 h-2 [&>*]:bg-accent" />
                    <CardTitle className="text-2xl font-headline text-primary">{currentQuestion.title}</CardTitle>
                    <CardDescription>{currentQuestion.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <RadioGroup onValueChange={handleSelect} className="gap-4">
                        {currentQuestion.options.map(option => (
                            <Label 
                                key={option} 
                                htmlFor={option} 
                                className="flex items-center space-x-3 p-4 rounded-md border border-border hover:bg-muted/50 cursor-pointer has-[input:checked]:border-accent has-[input:checked]:bg-accent/10"
                            >
                                <RadioGroupItem value={option} id={option} className="text-accent border-accent" />
                                <span>{option}</span>
                            </Label>
                        ))}
                    </RadioGroup>
                </CardContent>
                 <CardContent>
                    <Button onClick={handleNext} className="w-full btn-primary" disabled={!answers[currentQuestion.id]}>
                       {step < questions.length - 1 ? 'Próximo' : 'Finalizar e Entrar na Jornada'}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
