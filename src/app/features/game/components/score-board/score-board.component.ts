import { AsyncPipe, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable } from 'rxjs';
import { GameState } from '../../models/game-state.interface';
import { GameStore } from '../../store/game.store';

@Component({
  selector: 'app-score-board',
  standalone: true,
  imports: [AsyncPipe, NgIf],
  templateUrl: './score-board.component.html',
  styleUrl: './score-board.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScoreBoardComponent {
  public readonly state$: Observable<GameState>;

  constructor(private readonly gameStore: GameStore) {
    this.state$ = this.gameStore.state$;
  }
}
