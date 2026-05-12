import { AsyncPipe, NgFor, NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component } from "@angular/core";
import { GameCellComponent } from "../game-cell/game-cell.component";
import { GameService } from "../../services/game.service";
import { GameStore } from "../../store/game.store";
import { Observable } from "rxjs";
import { GameState } from "../../models/game-state.interface";

@Component({
  selector: "app-game-board",
  standalone: true,
  imports: [NgFor, NgIf, AsyncPipe, GameCellComponent],
  templateUrl: "./game-board.component.html",
  styleUrls: ["./game-board.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameBoardComponent {
  public readonly cells: number[];
  public readonly state$: Observable<GameState>;

  constructor(private readonly gameService: GameService, private readonly gameStore: GameStore) {
    this.cells = this.gameService.cells;
    this.state$ = this.gameStore.state$;
  }

  public trackByCellId(_index: number, cell: number): number {
    return cell;
  }

  public onCellSelected(cellId: number): void {
    this.gameService.handleCellSelected(cellId);
  }
}
