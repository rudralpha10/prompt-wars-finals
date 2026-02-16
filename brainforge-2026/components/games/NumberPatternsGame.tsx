import React, { useState, useEffect, useCallback } from "react";
import { useGameEngine } from "@/lib/gameEngine";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GameLayout } from "@/components/layout/GameLayout";
import { StatCard } from "@/components/layout/StatCard";
import { Timer, Trophy, AlertCircle, Hash } from "lucide-react";

export default function NumberPatternsGame() {
    const {
        state,
        startGame,
        addScore,
        registerMistake,
        dispatch,
    } = useGameEngine(60);

    const [sequence, setSequence] = useState<number[]>([]);
    const [answer, setAnswer] = useState("");
    const [feedback, setFeedback] = useState("");

    const generateSequence = useCallback(() => {
        const start = Math.floor(Math.random() * 20) + 1;
        const step = Math.floor(Math.random() * 5) + 1;
        const newSeq = [];
        for (let i = 0; i < 4; i++) {
            newSeq.push(start + i * step); // Simple arithmetic sequence for now
        }
        setSequence(newSeq);
    }, []);

    useEffect(() => {
        if (state.status === "PLAYING") {
            generateSequence();
            setFeedback("");
            setAnswer("");
        }
    }, [state.status, generateSequence]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (state.status !== "PLAYING") return;

        const last = sequence[sequence.length - 1];
        const step = sequence[1] - sequence[0];
        const expected = last + step;

        if (parseInt(answer) === expected) {
            addScore(100);
            setFeedback("Correct!");
            setTimeout(() => {
                setFeedback("");
                setAnswer("");
                generateSequence();
            }, 500);
        } else {
            registerMistake();
            setFeedback("Wrong!");
            setAnswer("");
        }
    };

    return (
        <GameLayout
            title="Number Patterns"
            description="Find the pattern and enter the next number."
            theme="from-blue-600 to-cyan-500"
            stats={
                <>
                    <StatCard title="Score" value={state.metrics.score} icon={Trophy} color="text-yellow-500" />
                    <StatCard title="Time" value={`${state.timeLeft}s`} icon={Timer} color="text-blue-500" />
                    <StatCard title="Mistakes" value={state.metrics.mistakes} icon={AlertCircle} color="text-red-500" />
                </>
            }
        >
            <div className="flex flex-col items-center justify-center gap-8 w-full max-w-lg mx-auto">
                <div className="flex flex-wrap justify-center gap-3 md:gap-4 bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm w-full">
                    {state.status === "PLAYING" ? (
                        <>
                            {sequence.map((num, i) => (
                                <div key={i} className="px-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm text-2xl md:text-3xl font-bold text-slate-800 tabular-nums">
                                    {num}
                                </div>
                            ))}
                            <div className="px-4 py-3 bg-blue-50 border border-blue-200 rounded-xl text-2xl md:text-3xl font-bold text-blue-600">
                                ?
                            </div>
                        </>
                    ) : (
                        <div className="text-xl text-slate-400 font-medium flex items-center gap-2">
                            <Hash className="w-5 h-5" />
                            Ready to start pattern recognition?
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="flex gap-3 w-full justify-center">
                    <Input
                        type="number"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="#"
                        className="max-w-[140px] text-center text-3xl h-16 bg-white border-slate-200 text-slate-900 placeholder:text-slate-300 focus-visible:ring-blue-500 shadow-sm rounded-xl font-bold"
                        disabled={state.status !== "PLAYING"}
                        autoFocus
                    />
                    <Button
                        type="submit"
                        disabled={state.status !== "PLAYING"}
                        className="h-16 px-8 text-xl bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg disabled:opacity-50"
                    >
                        Check
                    </Button>
                </form>

                <p className={`h-8 text-2xl font-bold transition-all duration-300 ${feedback === "Correct!" ? "text-green-600 scale-110" : "text-red-500 shake"}`}>
                    {feedback}
                </p>

                {state.status === "IDLE" && (
                    <Button size="lg" onClick={() => startGame()} className="mt-4 text-xl px-12 py-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 transition-transform shadow-lg shadow-blue-500/20 border-0 text-white font-bold">
                        Start Game
                    </Button>
                )}

                {state.status === "GAME_OVER" && (
                    <div className="text-center animate-fade-in mt-4">
                        <Button size="lg" onClick={() => dispatch({ type: "RESET_GAME" })} className="text-xl px-10 py-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-lg">
                            Play Again
                        </Button>
                    </div>
                )}
            </div>
        </GameLayout>
    );
}
