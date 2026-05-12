import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-game-cell",
  standalone: true,
  imports: [],
  templateUrl: "./game-cell.component.html",
  styleUrl: "./game-cell.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameCellComponent {
  @Input()
  public cell!: number;

  @Input()
  public active = false;

  @Output()
  public readonly cellSelected = new EventEmitter<number>();

  public onClick(): void {
    this.cellSelected.emit(this.cell);
  }
}
