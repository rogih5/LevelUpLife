import { Card } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function FriendsPage() {
    return (
        <div className="flex items-center justify-center h-full text-center">
            <Card className="p-8 bg-card/80 border border-primary/20 shadow-lg">
                <Users className="w-16 h-16 mx-auto text-primary mb-4"/>
                <h1 className="text-2xl font-bold font-headline">👥 Amigos</h1>
                <p className="text-gray-400 mt-2 max-w-xs">
                    O modo Multiplayer está em desenvolvimento! Em breve você poderá formar equipes e completar missões com seus amigos.
                </p>
            </Card>
        </div>
    );
}
