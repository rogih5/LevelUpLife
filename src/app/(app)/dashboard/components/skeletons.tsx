import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function MissionSkeleton() {
    return (
        <div>
            <Skeleton className="h-7 w-48 mb-4" />
            <div className="space-y-4">
                {[...Array(2)].map((_, i) => (
                    <Card key={i} className="bg-card/80 border-l-4 border-primary/50 shadow-lg">
                        <CardHeader>
                            <Skeleton className="h-6 w-3/4" />
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                            <Skeleton className="h-10 w-full mt-2" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}

export function QuestSkeleton() {
    return (
        <div>
            <Skeleton className="h-7 w-36 mb-4" />
            <Card className="bg-card/80 border-l-4 border-yellow-400/50 shadow-lg">
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-4 w-full" />
                </CardContent>
            </Card>
        </div>
    )
}
