import { AsyncPipe, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable } from 'rxjs';
import { GameState } from '../../models/game-state.interface';
import { GameService } from '../../services/game.service';
import { GameStore } from '../../store/game.store';

@Component({
  selector: 'app-game-result-modal',
  standalone: true,
  imports: [NgIf, AsyncPipe],
  templateUrl: './game-result-modal.component.html',
  styleUrl: './game-result-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameResultModalComponent {
  public readonly state$: Observable<GameState>;

  constructor(
    private readonly gameStore: GameStore,
    private readonly gameService: GameService,
  ) {
    this.state$ = this.gameStore.state$;
  }

  public onPlayAgain(): void {
    this.gameStore.resetGame();
    this.gameService.cancelRound();
  }

}
