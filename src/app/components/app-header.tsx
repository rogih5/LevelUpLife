import { Bell, User, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AppHeader() {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b border-white/10 fixed top-0 left-0 right-0 h-16 z-20">
      <div className="max-w-3xl mx-auto flex justify-between items-center h-full px-4">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          <span className="font-bold font-headline">João - Nível <span className="text-primary">5</span></span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-bold">
            <Star className="w-5 h-5 text-yellow-400" />
            <span>150 EXP</span>
          </div>
          <Button variant="ghost" size="icon" className="relative text-primary">
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-accent justify-center items-center text-xs text-accent-foreground">2</span>
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
