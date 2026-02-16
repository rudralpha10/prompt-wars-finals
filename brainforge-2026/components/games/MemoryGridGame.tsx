import React, { useState, useEffect, useCallback } from "react";
import { useGameEngine } from "@/lib/gameEngine";
import { Button } from "@/components/ui/button";
import { GameLayout } from "@/components/layout/GameLayout";
import { StatCard } from "@/components/layout/StatCard";
import { Timer, Trophy, Layers } from "lucide-react";

export default function MemoryGridGame() {
    const {
        state,
        startGame,
        addScore,
        registerMistake,
        dispatch,
    } = useGameEngine(60);

    const [gridSize, setGridSize] = useState(3);
    const [pattern, setPattern] = useState<number[]>([]);
    const [userPattern, setUserPattern] = useState<number[]>([]);
    const [isShowingPattern, setIsShowingPattern] = useState(false);
    const [level, setLevel] = useState(1);

    const startLevel = useCallback((lvl: number) => {
        setLevel(lvl);
        setUserPattern([]);
        setPattern([]);
        setIsShowingPattern(true);

        const tilesCount = lvl + 2;
        const newPattern: number[] = [];
        for (let i = 0; i < tilesCount; i++) {
            newPattern.push(Math.floor(Math.random() * (gridSize * gridSize)));
        }
        setPattern(newPattern);
    }, [gridSize]);

    useEffect(() => {
        if (state.status === "PLAYING") {
            startLevel(1);
        }
    }, [state.status, startLevel]);

    const [activeTile, setActiveTile] = useState<number | null>(null);

    // Effect to handle pattern display
    useEffect(() => {
        if (isShowingPattern && pattern.length > 0) {
            let i = 0;
            const interval = setInterval(() => {
                setActiveTile(pattern[i]);
                setTimeout(() => {
                    setActiveTile(null);
                }, 500);

                i++;
                if (i >= pattern.length) {
                    clearInterval(interval);
                    setIsShowingPattern(false);
                }
            }, 800);
            return () => clearInterval(interval);
        }
    }, [isShowingPattern, pattern]);

    const handleTileClick = (index: number) => {
        if (state.status !== "PLAYING" || isShowingPattern) return;

        const nextIndexToCheck = userPattern.length;

        if (pattern[nextIndexToCheck] === index) {
            const newUserPattern = [...userPattern, index];
            setUserPattern(newUserPattern);

            // Flash green briefly
            setActiveTile(index);
            setTimeout(() => setActiveTile(null), 200);

            if (newUserPattern.length === pattern.length) {
                addScore(level * 100);
                setTimeout(() => {
                    startLevel(level + 1);
                }, 1000);
            }
        } else {
            registerMistake();
            setActiveTile(index);
            setTimeout(() => setActiveTile(null), 200);
        }
    };

    return (
        <GameLayout
            title="Memory Grid"
            description="Watch the sequence and repeat it exactly."
            theme="from-purple-600 to-indigo-600"
            stats={
                <>
                    <StatCard title="Score" value={state.metrics.score} icon={Trophy} color="text-yellow-500" />
                    <StatCard title="Time" value={`${state.timeLeft}s`} icon={Timer} color="text-blue-500" />
                    <StatCard title="Level" value={level} icon={Layers} color="text-purple-500" />
                </>
            }
        >
            <div className="flex flex-col items-center justify-center gap-8">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="grid grid-cols-3 gap-4">
                        {Array.from({ length: gridSize * gridSize }).map((_, i) => (
                            <div
                                key={i}
                                onClick={() => handleTileClick(i)}
                                className={`
                                    w-20 h-20 md:w-24 md:h-24 rounded-xl cursor-pointer transition-all duration-200 shadow-sm
                                    ${activeTile === i
                                        ? "bg-indigo-600 shadow-lg scale-95"
                                        : "bg-white border border-slate-200 hover:bg-indigo-50 hover:border-indigo-200"
                                    }
                                `}
                            />
                        ))}
                    </div>
                </div>

                <div className="h-8 text-xl font-bold tracking-wide text-slate-700">
                    {isShowingPattern ? (
                        <span className="text-indigo-600 animate-pulse">WATCH PATTERN...</span>
                    ) : (
                        state.status === "PLAYING" ? (
                            <span className="text-green-600">YOUR TURN!</span>
                        ) : "READY?"
                    )}
                </div>

                {state.status === "IDLE" && (
                    <Button size="lg" onClick={() => startGame()} className="mt-4 text-xl px-12 py-8 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-105 transition-transform shadow-lg shadow-purple-500/20 border-0 text-white font-bold">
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
