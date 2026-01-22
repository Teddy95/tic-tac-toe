import { useState, useCallback } from 'react';
import type { GameState } from '../types';
import { createEmptyBoard, checkWinner, isBoardFull } from '../gameLogic';
import { Board } from './Board';
import { ScoreBoard } from './ScoreBoard';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../i18n/LanguageContext';

const initialGameState: GameState = {
  board: createEmptyBoard(),
  currentPlayer: 'X',
  winner: null,
  winningLine: null,
  scores: {
    X: 0,
    O: 0,
    draws: 0,
  },
};

export const TicTacToe = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const { t } = useLanguage();

  const handleCellClick = useCallback(
    (index: number) => {
      // Don't allow moves if game is over or cell is already filled
      if (gameState.winner || gameState.board[index]) {
        return;
      }

      // Update board with current player's move
      const newBoard = [...gameState.board];
      newBoard[index] = gameState.currentPlayer;

      // Check for winner
      const { winner, winningLine } = checkWinner(newBoard);

      if (winner) {
        // We have a winner!
        setGameState((prev) => ({
          ...prev,
          board: newBoard,
          winner,
          winningLine,
          scores: {
            ...prev.scores,
            [winner]: prev.scores[winner] + 1,
          },
        }));
      } else if (isBoardFull(newBoard)) {
        // It's a draw
        setGameState((prev) => ({
          ...prev,
          board: newBoard,
          winner: 'Draw',
          scores: {
            ...prev.scores,
            draws: prev.scores.draws + 1,
          },
        }));
      } else {
        // Continue game, switch player
        setGameState((prev) => ({
          ...prev,
          board: newBoard,
          currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
        }));
      }
    },
    [gameState.winner, gameState.board, gameState.currentPlayer]
  );

  const handleReset = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      board: createEmptyBoard(),
      currentPlayer: 'X',
      winner: null,
      winningLine: null,
    }));
  }, []);

  const handleResetScores = useCallback(() => {
    setGameState(initialGameState);
  }, []);

  return (
    <div className="tic-tac-toe">
      <header className="game-header">
        <h1 className="game-title">
          <span className="title-x">{t.title.tic}</span>
          <span className="title-o">{t.title.tac}</span>
          <span className="title-x">{t.title.toe}</span>
        </h1>
        <LanguageSwitcher />
      </header>

      <ScoreBoard scores={gameState.scores} />

      <div className="game-status">
        {gameState.winner ? (
          <div className="status-message winner-message">
            {gameState.winner === 'Draw' ? (
              <>
                <span className="emoji">🤝</span>
                <span>{t.gameStatus.draw}</span>
              </>
            ) : (
              <>
                <span className="emoji">🎉</span>
                <span>
                  {t.gameStatus.winner} <strong className={`player-${gameState.winner.toLowerCase()}`}>{gameState.winner}</strong> {t.gameStatus.wins}
                </span>
              </>
            )}
          </div>
        ) : (
          <div className="status-message">
            {t.gameStatus.currentPlayer}{' '}
            <strong className={`player-${gameState.currentPlayer.toLowerCase()}`}>{gameState.currentPlayer}</strong>
          </div>
        )}
      </div>

      <Board board={gameState.board} winningLine={gameState.winningLine} onCellClick={handleCellClick} />

      <div className="game-controls">
        <button className="btn btn-primary" onClick={handleReset}>
          {t.buttons.newGame}
        </button>
        <button className="btn btn-secondary" onClick={handleResetScores}>
          {t.buttons.resetScores}
        </button>
      </div>
    </div>
  );
};
