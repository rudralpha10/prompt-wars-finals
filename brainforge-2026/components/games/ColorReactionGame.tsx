import React, { useState, useEffect, useRef, useCallback } from "react";
import { useGameEngine } from "@/lib/gameEngine";
import { Button } from "@/components/ui/button";
import { GameLayout } from "@/components/layout/GameLayout";
import { StatCard } from "@/components/layout/StatCard";
import { Timer, Trophy, AlertCircle, Zap } from "lucide-react";

export default function ColorReactionGame() {
    const {
        state,
        startGame,
        addScore,
        registerMistake,
        updateMetrics,
        dispatch,
    } = useGameEngine(30);

    const [gameState, setGameState] = useState<"WAITING" | "READY" | "CLICK">("WAITING");
    const [message, setMessage] = useState("Click Start to begin");
    const startTimeRef = useRef<number | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const nextRound = useCallback(() => {
        setMessage("Wait for Green...");
        setGameState("READY");
        const randomDelay = Math.floor(Math.random() * 3000) + 1000;
        timeoutRef.current = setTimeout(() => {
            setGameState("CLICK");
            setMessage("CLICK NOW!");
            startTimeRef.current = Date.now();
        }, randomDelay);
    }, []);

    // Reset internal state when game starts/ends
    useEffect(() => {
        if (state.status === "IDLE") {
            setGameState("WAITING");
            setMessage("Click Start to begin");
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        } else if (state.status === "PLAYING" && gameState === "WAITING") {
            nextRound();
        }
    }, [state.status, gameState, nextRound]);

    const handleClick = () => {
        if (state.status !== "PLAYING") return;

        if (gameState === "READY") {
            // Clicked too early
            setMessage("Too Early! Penalty.");
            registerMistake();
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            // Brief pause before retry
            setTimeout(nextRound, 1000);
        } else if (gameState === "CLICK") {
            // Correct click
            if (startTimeRef.current) {
                const reactionTime = Date.now() - startTimeRef.current;
                addScore(Math.max(0, 1000 - reactionTime)); // Simple score
                updateMetrics({ reactionTime });

                setMessage(`${reactionTime}ms!`);
                setGameState("WAITING");

                // Next round immediately
                setTimeout(nextRound, 1000);
            }
        }
    };

    return (
        <GameLayout
            title="Color Reaction"
            description="Test your reflexes. Wait for red to turn green, then click as fast as you can!"
            theme="from-pink-500 to-orange-500"
            stats={
                <>
                    <StatCard
                        title="Score"
                        value={state.metrics.score}
                        icon={Trophy}
                        color="text-yellow-500"
                    />
                    <StatCard
                        title="Time"
                        value={`${state.timeLeft}s`}
                        icon={Timer}
                        color="text-blue-500"
                    />
                    <StatCard
                        title="Mistakes"
                        value={state.metrics.mistakes}
                        icon={AlertCircle}
                        color="text-red-500"
                    />
                    <StatCard
                        title="Best Reaction"
                        value={state.metrics.reactionTime ? `${state.metrics.reactionTime}ms` : '-'}
                        icon={Zap}
                        color="text-purple-500"
                    />
                </>
            }
        >
            <div className="flex flex-col items-center justify-center w-full h-full min-h-[400px] gap-8">
                <div
                    className={`w-full max-w-md aspect-square rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 shadow-xl
                        ${gameState === "WAITING" ? "bg-slate-100 text-slate-400 border-4 border-slate-200" :
                            gameState === "READY" ? "bg-red-500 text-white scale-95 shadow-red-500/50" :
                                "bg-green-500 text-white scale-110 shadow-green-500/50"
                        }`}
                    onClick={handleClick}
                >
                    <h1 className="text-4xl md:text-5xl font-black text-center select-none px-4">
                        {message}
                    </h1>
                </div>

                {state.status === "IDLE" && (
                    <Button size="lg" onClick={() => startGame()} className="text-xl px-12 py-8 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 hover:scale-105 transition-transform shadow-lg shadow-orange-500/20 border-0 text-white font-bold">
                        Start Game
                    </Button>
                )}

                {state.status === "GAME_OVER" && (
                    <div className="text-center animate-fade-in">
                        <h2 className="text-4xl font-black text-slate-900 mb-6 drop-shadow-sm">Game Over!</h2>
                        <Button size="lg" onClick={() => dispatch({ type: "RESET_GAME" })} className="text-xl px-10 py-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-lg">
                            Play Again
                        </Button>
                    </div>
                )}
            </div>
        </GameLayout>
    );
}
