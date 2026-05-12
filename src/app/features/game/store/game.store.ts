import { Injectable } from "@angular/core";
import { GameState } from "../models/game-state.interface";
import { defaultTime, MAX_TIME, MIN_TIME, WINNING_SCORE } from "../models/game.constants";
import { BehaviorSubject, shareReplay } from "rxjs";
import { RoundWinner } from "../models/game-status.type";

const initialState = (): GameState => ({
  playerScore: 0,
  computerScore: 0,
  time: defaultTime,
  gameStatus: "isWaiting",
  activeCell: null,
  isRunning: false,
  lastWinner: null,
  gameWinner: null,
  roundId: 0,
});

@Injectable({
  providedIn: 'root'
})
export class GameStore {
  private readonly state = new BehaviorSubject<GameState>(initialState());

  public readonly state$ = this.state.asObservable().pipe(
    shareReplay({ bufferSize: 1, refCount: true })
  );

  public startGame(): void {
    const currentTime = this.state.getValue().time;
    this.state.next({
      ...this.state.getValue(),
      gameStatus: "isRunning",
      isRunning: true,
      playerScore: 0,
      computerScore: 0,
      time: currentTime,
      activeCell: null,
      roundId: 0,
      lastWinner: null,
      gameWinner: null,
    });
  }

  public resetGame(): void {
    this.state.next(initialState());
  }

  public pauseGame(): void {
    const state = this.state.getValue();
    if (state.gameStatus !== "isRunning") {
      return;
    }

    this.state.next({
      ...state,
      gameStatus: "isPaused",
      isRunning: false,
    });
  }

  public resumeGame(): void {
    const state = this.state.getValue();
    if (state.gameStatus !== "isPaused") {
      return;
    }

    this.state.next({
      ...state,
      gameStatus: "isRunning",
      isRunning: true,
    });
  }

  public setTime(time: number): void {
    const normalizedTime = Math.min(Math.max(time, MIN_TIME), MAX_TIME);
    this.updateState({
      time: normalizedTime,
    });
  }

  public setActiveCell(activeCell: number | null): void {
    this.updateState({
      activeCell,
    });
  }

  public resolveRound(winner: RoundWinner): void {
    const state = this.state.getValue();
    const playerScore = winner === "player" ? state.playerScore + 1 : state.playerScore;
    const computerScore = winner === "computer" ? state.computerScore + 1 : state.computerScore;
    const isFinished = playerScore >= WINNING_SCORE || computerScore >= WINNING_SCORE;
    const gameWinner = isFinished ? (playerScore > computerScore ? "player" : "computer") : null;

    this.updateState({
      playerScore,
      computerScore,
      lastWinner: winner,
      activeCell: null,
      roundId: state.roundId + 1,
      gameStatus: isFinished ? "isFinished" : "isRunning",
      isRunning: !isFinished,
      gameWinner,
    });
  }

  public getStateSnapshot(): GameState {
    return this.state.getValue();
  }

  private updateState(patch: Partial<GameState>): void {
    this.state.next({
      ...this.state.getValue(),
      ...patch,
    });
  }
}
