export interface GameMetrics {
    reactionTime?: number; // mostly for reaction games, in ms
    accuracy?: number; // percentage 0-100
    mistakes: number;
    score: number;
    difficultyLevel: number; // 1-10? or generic number
}

export type GameStatus = "IDLE" | "PLAYING" | "GAME_OVER";

export interface GameState {
    status: GameStatus;
    metrics: GameMetrics;
    timeLeft?: number; // optional, for timed games
}

export type GameAction =
    | { type: "START_GAME" }
    | { type: "END_GAME" }
    | { type: "ADD_SCORE"; payload: number }
    | { type: "REGISTER_MISTAKE" }
    | { type: "SET_DIFFICULTY"; payload: number }
    | { type: "UPDATE_METRICS"; payload: Partial<GameMetrics> }
    | { type: "TICK_TIMER" }
    | { type: "RESET_GAME" };
