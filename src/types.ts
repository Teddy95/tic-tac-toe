export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type Board = CellValue[];
export type WinningLine = number[] | null;

export interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player | 'Draw' | null;
  winningLine: WinningLine;
  scores: {
    X: number;
    O: number;
    draws: number;
  };
}
