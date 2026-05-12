import { ChangeDetectionStrategy, Component, DestroyRef, OnInit } from '@angular/core';
import { AsyncPipe, NgIf } from '@angular/common';
import { debounceTime, distinctUntilChanged, filter, map, Observable } from 'rxjs';
import { GameStore } from '../../store/game.store';
import { defaultTime, MAX_TIME, MIN_TIME } from '../../models/game.constants';
import { GameState } from '../../models/game-state.interface';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game-controls',
  standalone: true,
  imports: [AsyncPipe, NgIf, ReactiveFormsModule],
  templateUrl: './game-controls.component.html',
  styleUrl: './game-controls.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameControlsComponent implements OnInit {
  public readonly minTime: number = MIN_TIME;
  public readonly maxTime: number = MAX_TIME;
  public readonly timeStep: number = 50;
  public readonly state$: Observable<GameState>;

  public readonly timeControl = new FormControl<number>(defaultTime, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.min(this.minTime),
      Validators.max(this.maxTime),
    ],
  });

  constructor(
    private readonly gameStore: GameStore,
    private readonly gameService: GameService,
    private readonly destroyRef: DestroyRef,
  ) {
    this.state$ = this.gameStore.state$;
  }

  public ngOnInit(): void {
    this.timeControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        filter(() => this.timeControl.valid),
        map((value) => Number(value)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((value) => this.gameStore.setTime(value));
  }

  public getTimeValidationMessage(): string {
    if (!this.timeControl.touched || !this.timeControl.errors) {
      return '';
    }

    if (this.timeControl.hasError('required')) {
      return 'Reaction time is required.';
    }

    if (this.timeControl.hasError('min')) {
      return `Minimum value is ${this.minTime} ms.`;
    }

    if (this.timeControl.hasError('max')) {
      return `Maximum value is ${this.maxTime} ms.`;
    }

    return 'Please enter a valid number.';
  }

  public onStartGame(): void {
    if (this.timeControl.valid) {
      this.gameStore.setTime(this.timeControl.value);
    }
    this.gameStore.startGame();
    this.gameService.startRound();
  }

  public onResetGame(): void {
    this.gameStore.resetGame();
    this.gameService.cancelRound();
  }

  public onPauseGame(): void {
    const state = this.gameStore.getStateSnapshot();

    if (state.gameStatus === 'isRunning') {
      this.gameService.cancelRound();
      this.gameStore.pauseGame();
      return;
    }

    if (state.gameStatus === 'isPaused') {
      this.gameStore.resumeGame();
      this.gameService.startRound();
    }
  }
}
