import type { Board as BoardType, WinningLine } from '../types';
import { Cell } from './Cell';

interface BoardProps {
  board: BoardType;
  winningLine: WinningLine;
  onCellClick: (index: number) => void;
}

export const Board = ({ board, winningLine, onCellClick }: BoardProps) => {
  return (
    <div className="board">
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onClick={() => onCellClick(index)}
          isWinningCell={winningLine?.includes(index) || false}
        />
      ))}
    </div>
  );
};
