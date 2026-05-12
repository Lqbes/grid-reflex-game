import { Injectable } from "@angular/core";
import { GameStore } from "../store/game.store";

@Injectable({
  providedIn: "root",
})
export class GameService {
  public readonly cells = Array.from(
    { length: 100 },
    (_, index) => index,
  );
  private roundTimerId: ReturnType<typeof setTimeout> | null = null;
  private lastCellId: number | null = null;
  private isRoundResolved = false;

  constructor(private readonly gameStore: GameStore) {}

  public startRound(): number {
    this.clearRoundTimer();
    this.isRoundResolved = false;
    const randomId = this.getRandomCellId();
    this.lastCellId = randomId;
    this.gameStore.setActiveCell(randomId);
    this.startRoundTimer();
    return randomId;
  }

  public handleCellSelected(cellId: number): void {
    const state = this.gameStore.getStateSnapshot();
    if (!state.isRunning || state.gameStatus !== "isRunning") {
      return;
    }

    if (state.activeCell !== cellId) {
      return;
    }
    
    if (this.isRoundResolved) {
      return;
    }

    this.isRoundResolved = true;
    this.clearRoundTimer();
    this.gameStore.resolveRound("player");

    if (this.gameStore.getStateSnapshot().isRunning) {
      this.startRound();
    }
  }

  public cancelRound(): void {
    this.isRoundResolved = true;
    this.clearRoundTimer();
    this.gameStore.setActiveCell(null);
  }

  private startRoundTimer(): void {
    const reactionTime = this.gameStore.getStateSnapshot().time;
    this.roundTimerId = setTimeout(() => {
      if (this.isRoundResolved) {
        return;
      }
      this.isRoundResolved = true;
      this.gameStore.resolveRound("computer");
      if (this.gameStore.getStateSnapshot().isRunning) {
        this.startRound();
      }
    }, reactionTime);
  }

  private clearRoundTimer(): void {
    if (this.roundTimerId === null) {
      return;
    }

    clearTimeout(this.roundTimerId);
    this.roundTimerId = null;
  }

  private getRandomCellId(): number {
    if (this.cells.length <= 1) {
      return 0;
    }

    let randomId = Math.floor(Math.random() * this.cells.length);
    while (randomId === this.lastCellId) {
      randomId = Math.floor(Math.random() * this.cells.length);
    }

    return randomId;
  }
}
