import { GameStatus, RoundWinner } from "./game-status.type";

export interface GameState {
    playerScore: number;
    computerScore: number;
    time: number;
    gameStatus: GameStatus;
    activeCell: number | null;
    isRunning: boolean;
    lastWinner: RoundWinner | null;
    gameWinner: RoundWinner | null;
    roundId: number;
}