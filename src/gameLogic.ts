import type { Board, Player, WinningLine } from './types';

// All possible winning combinations
const WINNING_COMBINATIONS = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
];

/**
 * Check if there's a winner and return the winner and winning line
 */
export const checkWinner = (board: Board): { winner: Player | null; winningLine: WinningLine } => {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a] as Player,
        winningLine: combination,
      };
    }
  }
  return { winner: null, winningLine: null };
};

/**
 * Check if the board is full (draw condition)
 */
export const isBoardFull = (board: Board): boolean => {
  return board.every((cell) => cell !== null);
};

/**
 * Create an empty board
 */
export const createEmptyBoard = (): Board => {
  return Array(9).fill(null);
};
