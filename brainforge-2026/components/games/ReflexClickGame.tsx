import React, { useState, useEffect, useRef, useCallback } from "react";
import { useGameEngine } from "@/lib/gameEngine";
import { Button } from "@/components/ui/button";
import { GameLayout } from "@/components/layout/GameLayout";
import { StatCard } from "@/components/layout/StatCard";
import { Timer, Trophy, AlertCircle } from "lucide-react";

export default function ReflexClickGame() {
    const {
        state,
        startGame,
        addScore,
        registerMistake,
        dispatch,
    } = useGameEngine(45);

    const [target, setTarget] = useState<{ x: number, y: number, id: number } | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const spawnTarget = useCallback(() => {
        if (!containerRef.current) return;
        const { width, height } = containerRef.current.getBoundingClientRect();

        const size = 64;
        const x = Math.random() * (width - size);
        const y = Math.random() * (height - size);

        setTarget({ x, y, id: Date.now() });
    }, []);

    useEffect(() => {
        if (state.status === "PLAYING" && !target) {
            spawnTarget();
        } else if (state.status !== "PLAYING") {
            setTarget(null);
        }
    }, [state.status, target, spawnTarget]);


    const handleTargetClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (state.status !== "PLAYING") return;

        addScore(150);
        setTarget(null); // Will trigger spawnTarget via effect
    };

    const handleBackgroundClick = () => {
        if (state.status === "PLAYING") {
            registerMistake();
        }
    };

    return (
        <GameLayout
            title="Reflex Challenge"
            description="Click the red targets as quickly as possible. Don't miss!"
            theme="from-red-600 to-orange-500"
            stats={
                <>
                    <StatCard title="Score" value={state.metrics.score} icon={Trophy} color="text-yellow-500" />
                    <StatCard title="Time" value={`${state.timeLeft}s`} icon={Timer} color="text-blue-500" />
                    <StatCard title="Misses" value={state.metrics.mistakes} icon={AlertCircle} color="text-red-500" />
                </>
            }
        >
            <div className="flex flex-col items-center gap-4 w-full h-full">
                <div
                    className="w-full h-full min-h-[400px] relative bg-slate-50 rounded-2xl cursor-crosshair overflow-hidden border border-slate-200 shadow-inner"
                    ref={containerRef}
                    onClick={handleBackgroundClick}
                >
                    {/* Grid minimal pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

                    {state.status === "PLAYING" && target && (
                        <div
                            style={{
                                position: "absolute",
                                left: target.x,
                                top: target.y,
                                width: 64,
                                height: 64,
                            }}
                            className="rounded-full bg-gradient-to-r from-red-600 to-orange-500 shadow-lg cursor-pointer hover:scale-110 active:scale-95 transition-transform flex items-center justify-center animate-scale-in z-20"
                            onMouseDown={handleTargetClick}
                        >
                            <div className="w-[50%] h-[50%] rounded-full border-2 border-white/50" />
                        </div>
                    )}

                    {state.status === "IDLE" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-10 pointer-events-none">
                            {/* Button is outside now for better z-index handling or we can keep it here but careful with clicks */}
                        </div>
                    )}
                    {state.status === "GAME_OVER" && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 backdrop-blur-md z-10 animate-fade-in">
                            <h2 className="text-4xl font-black text-slate-900 mb-6 drop-shadow-sm">Time&apos;s Up!</h2>
                            <Button size="lg" onClick={() => dispatch({ type: "RESET_GAME" })} className="text-xl px-10 py-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-lg">
                                Try Again
                            </Button>
                        </div>
                    )}
                </div>

                {state.status === "IDLE" && (
                    <Button size="lg" onClick={() => startGame()} className="text-xl px-12 py-8 rounded-full bg-gradient-to-r from-red-600 to-orange-500 hover:scale-105 transition-transform shadow-lg shadow-red-500/20 border-0 text-white font-bold z-20 relative -mt-32">
                        Start Challenge
                    </Button>
                )}
            </div>
        </GameLayout>
    );
}
