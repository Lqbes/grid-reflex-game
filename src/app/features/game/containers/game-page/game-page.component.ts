import { ChangeDetectionStrategy, Component } from "@angular/core";
import { GameBoardComponent } from "../../components/game-board/game-board.component";
import { ScoreBoardComponent } from "../../components/score-board/score-board.component";
import { GameStatusComponent } from "../../components/game-status/game-status.component";
import { GameControlsComponent } from "../../components/game-controls/game-controls.component";
import { GameResultModalComponent } from "../../components/game-result-modal/game-result-modal.component";

@Component({
  selector: "app-game-page",
  standalone: true,
  imports: [
    ScoreBoardComponent,
    GameStatusComponent,
    GameControlsComponent,
    GameBoardComponent,
    GameResultModalComponent,
  ],
  templateUrl: "./game-page.component.html",
  styleUrls: ["./game-page.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GamePageComponent {}
