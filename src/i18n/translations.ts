export type Language = 'en' | 'de';

export interface Translations {
  title: {
    tic: string;
    tac: string;
    toe: string;
  };
  scoreboard: {
    playerX: string;
    playerO: string;
    draws: string;
  };
  gameStatus: {
    currentPlayer: string;
    winner: string;
    draw: string;
    wins: string;
  };
  buttons: {
    newGame: string;
    resetScores: string;
  };
  accessibility: {
    emptyCell: string;
    languageSwitch: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    title: {
      tic: 'Tic',
      tac: 'Tac',
      toe: 'Toe',
    },
    scoreboard: {
      playerX: 'Player X',
      playerO: 'Player O',
      draws: 'Draws',
    },
    gameStatus: {
      currentPlayer: 'Current Player:',
      winner: 'Player',
      draw: "It's a Draw!",
      wins: 'wins!',
    },
    buttons: {
      newGame: '🔄 New Game',
      resetScores: '🔢 Reset Scores',
    },
    accessibility: {
      emptyCell: 'Empty cell',
      languageSwitch: 'Switch language',
    },
  },
  de: {
    title: {
      tic: 'Tic',
      tac: 'Tac',
      toe: 'Toe',
    },
    scoreboard: {
      playerX: 'Spieler X',
      playerO: 'Spieler O',
      draws: 'Unentschieden',
    },
    gameStatus: {
      currentPlayer: 'Aktueller Spieler:',
      winner: 'Spieler',
      draw: 'Unentschieden!',
      wins: 'gewinnt!',
    },
    buttons: {
      newGame: '🔄 Neues Spiel',
      resetScores: '🔢 Punkte zurücksetzen',
    },
    accessibility: {
      emptyCell: 'Leere Zelle',
      languageSwitch: 'Sprache wechseln',
    },
  },
};
