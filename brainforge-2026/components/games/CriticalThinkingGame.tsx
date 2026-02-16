import React, { useState, useEffect } from "react";
import { useGameEngine } from "@/lib/gameEngine";
import { Button } from "@/components/ui/button";
import { GameLayout } from "@/components/layout/GameLayout";
import { StatCard } from "@/components/layout/StatCard";
import { Timer, Trophy, BrainCircuit } from "lucide-react";

const riddles = [
    { q: "What has keys, but no locks; space, but no room; you can enter, but never go outside?", a: "keyboard", options: ["Piano", "Map", "Keyboard", "Glitch"] },
    { q: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind.", a: "echo", options: ["Ghost", "Echo", "Cloud", "Radio"] },
    { q: "The more of this there is, the less you see. What is it?", a: "darkness", options: ["Fog", "Light", "Darkness", "Glass"] },
    { q: "What has many keys but can't open a single lock?", a: "piano", options: ["Piano", "Keyboard", "Map", "Safe"] },
];

export default function CriticalThinkingGame() {
    const {
        state,
        startGame,
        addScore,
        registerMistake,
        dispatch,
    } = useGameEngine(90);

    const [currentRiddleIndex, setCurrentRiddleIndex] = useState(0);

    useEffect(() => {
        if (state.status === "PLAYING") {
            setCurrentRiddleIndex(0);
        }
    }, [state.status]);


    const handleAnswer = (option: string) => {
        if (state.status !== "PLAYING") return;

        const currentRiddle = riddles[currentRiddleIndex];
        if (option.toLowerCase() === currentRiddle.a.toLowerCase()) {
            addScore(200);

            if (currentRiddleIndex < riddles.length - 1) {
                setCurrentRiddleIndex(prev => prev + 1);
            } else {
                addScore(500); // Completion bonus
                dispatch({ type: "END_GAME" });
            }
        } else {
            registerMistake();
        }
    };

    const currentRiddle = riddles[currentRiddleIndex];

    return (
        <GameLayout
            title="Critical Thinking"
            description="Solve these logic puzzles before time runs out."
            theme="from-emerald-600 to-teal-500"
            stats={
                <>
                    <StatCard title="Score" value={state.metrics.score} icon={Trophy} color="text-yellow-500" />
                    <StatCard title="Time" value={`${state.timeLeft}s`} icon={Timer} color="text-blue-500" />
                    <StatCard title="Puzzle" value={`${currentRiddleIndex + 1}/${riddles.length}`} icon={BrainCircuit} color="text-emerald-500" />
                </>
            }
        >
            <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto gap-8">
                {state.status === "PLAYING" ? (
                    <>
                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 w-full animate-fade-in shadow-sm">
                            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center leading-relaxed">
                                &quot;{currentRiddle.q}&quot;
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                            {currentRiddle.options.map((option, idx) => (
                                <Button
                                    key={idx}
                                    onClick={() => handleAnswer(option)}
                                    className="h-20 text-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all rounded-xl"
                                >
                                    {option}
                                </Button>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center gap-6">
                        {state.status === "IDLE" ? (
                            <Button size="lg" onClick={() => startGame()} className="mt-4 text-xl px-12 py-8 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:scale-105 transition-transform shadow-lg shadow-emerald-500/20 border-0 text-white font-bold">
                                Start Quiz
                            </Button>
                        ) : (
                            <div className="text-center animate-fade-in">
                                <h2 className="text-4xl font-black text-slate-900 mb-6 drop-shadow-sm">
                                    {state.metrics.score > 0 ? "Quiz Complete!" : "Game Over"}
                                </h2>
                                <Button size="lg" onClick={() => dispatch({ type: "RESET_GAME" })} className="text-xl px-10 py-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-lg">
                                    Retry
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </GameLayout>
    );
}
