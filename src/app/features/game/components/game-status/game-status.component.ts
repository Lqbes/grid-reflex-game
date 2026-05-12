import { AsyncPipe, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable } from 'rxjs';
import { GameState } from '../../models/game-state.interface';
import { GameStore } from '../../store/game.store';

@Component({
  selector: 'app-game-status',
  standalone: true,
  imports: [AsyncPipe, NgIf],
  templateUrl: './game-status.component.html',
  styleUrl: './game-status.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameStatusComponent {
  public readonly state$: Observable<GameState>;

  constructor(private readonly gameStore: GameStore) {
    this.state$ = this.gameStore.state$;
  }
}
