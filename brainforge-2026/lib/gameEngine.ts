import { useReducer, useEffect, useCallback } from "react";
import { GameState, GameAction, GameMetrics } from "@/types/game";

const initialMetrics: GameMetrics = {
    reactionTime: 0,
    accuracy: 100,
    mistakes: 0,
    score: 0,
    difficultyLevel: 1,
};

const initialState: GameState = {
    status: "IDLE",
    metrics: initialMetrics,
    timeLeft: 0,
};

function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case "START_GAME":
            return {
                ...state,
                status: "PLAYING",
                metrics: { ...initialMetrics, difficultyLevel: state.metrics.difficultyLevel },
                timeLeft: 60, // Default 60s timer, can be overridden
            };
        case "END_GAME":
            return {
                ...state,
                status: "GAME_OVER",
            };
        case "ADD_SCORE":
            return {
                ...state,
                metrics: {
                    ...state.metrics,
                    score: state.metrics.score + action.payload,
                },
            };
        case "REGISTER_MISTAKE":
            return {
                ...state,
                metrics: {
                    ...state.metrics,
                    mistakes: state.metrics.mistakes + 1,
                    // Simple accuracy calculation: prevents division by zero if needed in complex tracking
                    // For now just tracking raw mistakes
                },
            };
        case "SET_DIFFICULTY":
            return {
                ...state,
                metrics: {
                    ...state.metrics,
                    difficultyLevel: action.payload,
                },
            };
        case "UPDATE_METRICS":
            return {
                ...state,
                metrics: {
                    ...state.metrics,
                    ...action.payload
                }
            }
        case "TICK_TIMER":
            if (state.timeLeft !== undefined && state.timeLeft > 0) {
                return {
                    ...state,
                    timeLeft: state.timeLeft - 1,
                };
            } else if (state.timeLeft === 0 && state.status === "PLAYING") {
                return {
                    ...state,
                    status: "GAME_OVER"
                }
            }
            return state;
        case "RESET_GAME":
            return {
                ...initialState,
                metrics: {
                    ...initialMetrics,
                    difficultyLevel: state.metrics.difficultyLevel
                }
            };
        default:
            return state;
    }
}

export function useGameEngine(initialDuration: number = 60) {
    const [state, dispatch] = useReducer(gameReducer, {
        ...initialState,
        timeLeft: initialDuration,
    });

    const startGame = useCallback(() => {
        dispatch({ type: "START_GAME" });
    }, []);

    const endGame = useCallback(() => {
        dispatch({ type: "END_GAME" });
    }, []);

    const addScore = useCallback((points: number) => {
        dispatch({ type: "ADD_SCORE", payload: points });
    }, []);

    const registerMistake = useCallback(() => {
        dispatch({ type: "REGISTER_MISTAKE" });
    }, []);

    const setDifficulty = useCallback((level: number) => {
        dispatch({ type: "SET_DIFFICULTY", payload: level });
    }, []);

    const updateMetrics = useCallback((metrics: Partial<GameMetrics>) => {
        dispatch({ type: "UPDATE_METRICS", payload: metrics });
    }, []);


    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (state.status === "PLAYING" && state.timeLeft !== undefined) {
            timer = setInterval(() => {
                dispatch({ type: "TICK_TIMER" });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [state.status, state.timeLeft]);

    return {
        state,
        startGame,
        endGame,
        addScore,
        registerMistake,
        setDifficulty,
        updateMetrics,
        dispatch
    };
}
