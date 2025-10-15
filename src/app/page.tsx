import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';

export default function LanguageSelectionPage() {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-sm bg-card/80 border border-primary/20 shadow-lg text-center">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <Languages className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-2xl font-headline text-primary">Bem-vindo! / Welcome!</CardTitle>
          <CardDescription>Escolha seu idioma. / Choose your language.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button asChild className="w-full btn-primary">
            <Link href="/login">Português (Brasil)</Link>
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href="/login">English</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
