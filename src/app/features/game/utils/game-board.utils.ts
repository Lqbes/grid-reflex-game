export function buildBoardCellIds(boardSize: number): number[] {
  const totalCells = boardSize * boardSize;
  return Array.from({ length: totalCells }, (_, cellId) => cellId);
}

export function getNextCellId(totalCells: number, previousCellId: number | null): number {
  if (totalCells <= 1) {
    return 0;
  }

  let nextCellId = Math.floor(Math.random() * totalCells);
  while (nextCellId === previousCellId) {
    nextCellId = Math.floor(Math.random() * totalCells);
  }

  return nextCellId;
}
