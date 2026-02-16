import Link from "next/link";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Trophy, Play, Zap, Brain, Grid, MousePointer2 } from "lucide-react";

// Game data with themes and icons
const games = [
    {
        name: "Color Reaction",
        slug: "color-reaction",
        description: "Test your reaction time to changing colors.",
        difficulty: "Easy",
        theme: "from-[#FF6B6B] to-[#F97316]",
        icon: Zap,
    },
    {
        name: "Number Patterns",
        slug: "number-patterns",
        description: "Identify the next number in the sequence.",
        difficulty: "Medium",
        theme: "from-[#2563EB] to-[#06B6D4]",
        icon: Brain,
    },
    {
        name: "Memory Grid",
        slug: "memory-grid",
        description: "Memorize the pattern of highlighted tiles.",
        difficulty: "Hard",
        theme: "from-[#7C3AED] to-[#4F46E5]",
        icon: Grid,
    },
    {
        name: "Reflex Challenge",
        slug: "reflex-challenge",
        description: "Click the targets as fast as you can.",
        difficulty: "Medium",
        theme: "from-[#DC2626] to-[#F97316]",
        icon: MousePointer2,
    },
    {
        name: "Critical Thinking",
        slug: "critical-thinking",
        description: "Solve logic puzzles under time pressure.",
        difficulty: "Expert",
        theme: "from-[#059669] to-[#14B8A6]",
        icon: Brain,
    },
];

export default function Dashboard() {
    return (
        <div className="container mx-auto py-12 px-4 min-h-screen">
            <header className="mb-16 text-center animate-fade-in space-y-4">
                <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm">
                    BrainForge Dashboard
                </h1>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
                    Select a challenge to sharpen your mind.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {games.map((game, index) => (
                    <Card
                        key={game.slug}
                        className={cn(
                            "relative overflow-hidden border border-slate-200 bg-white rounded-2xl transition-all duration-300",
                            "hover:scale-[1.02] hover:shadow-xl group",
                            "animate-scale-in"
                        )}
                        style={{
                            animationDelay: `${index * 100}ms`
                        }}
                    >
                        {/* Gradient Accent Strip */}
                        <div className={cn("absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r opacity-80 group-hover:opacity-100 transition-opacity", game.theme)} />

                        <CardHeader className="pl-6 pb-2 pt-8">
                            <div className="flex justify-between items-start">
                                <div className={cn("p-3 rounded-xl bg-gradient-to-br text-white shadow-md", game.theme)}>
                                    <game.icon className="w-6 h-6" />
                                </div>
                                <span className={cn(
                                    "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                                    game.difficulty === "Easy" ? "bg-green-100/50 text-green-700" :
                                        game.difficulty === "Medium" ? "bg-yellow-100/50 text-yellow-700" :
                                            "bg-red-100/50 text-red-700"
                                )}>
                                    {game.difficulty}
                                </span>
                            </div>
                            <CardTitle className="mt-4 text-2xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors">
                                {game.name}
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="pl-6">
                            <CardDescription className="text-slate-500 mb-6 text-base leading-relaxed">
                                {game.description}
                            </CardDescription>

                            <div className="flex items-center justify-between mt-auto">
                                <div className="flex items-center text-sm text-slate-400 gap-1.5">
                                    <Trophy className="w-4 h-4 text-amber-500" />
                                    <span>Best: --</span>
                                </div>

                                <Link href={`/games/${game.slug}`}>
                                    <Button
                                        className={cn(
                                            "gap-2 text-white border-0 shadow-md hover:shadow-lg hover:brightness-105 transition-all rounded-full px-6",
                                            "bg-gradient-to-r",
                                            game.theme
                                        )}
                                    >
                                        <Play className="w-4 h-4 fill-current" />
                                        Play
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
