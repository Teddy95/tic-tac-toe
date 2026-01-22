import { useLanguage } from '../i18n/LanguageContext';

interface ScoreBoardProps {
  scores: {
    X: number;
    O: number;
    draws: number;
  };
}

export const ScoreBoard = ({ scores }: ScoreBoardProps) => {
  const { t } = useLanguage();

  return (
    <div className="scoreboard">
      <div className="score-item player-x">
        <span className="score-label">{t.scoreboard.playerX}</span>
        <span className="score-value">{scores.X}</span>
      </div>
      <div className="score-item draws">
        <span className="score-label">{t.scoreboard.draws}</span>
        <span className="score-value">{scores.draws}</span>
      </div>
      <div className="score-item player-o">
        <span className="score-label">{t.scoreboard.playerO}</span>
        <span className="score-value">{scores.O}</span>
      </div>
    </div>
  );
};
