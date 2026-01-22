interface ScoreBoardProps {
  scores: {
    X: number;
    O: number;
    draws: number;
  };
}

export const ScoreBoard = ({ scores }: ScoreBoardProps) => {
  return (
    <div className="scoreboard">
      <div className="score-item player-x">
        <span className="score-label">Player X</span>
        <span className="score-value">{scores.X}</span>
      </div>
      <div className="score-item draws">
        <span className="score-label">Draws</span>
        <span className="score-value">{scores.draws}</span>
      </div>
      <div className="score-item player-o">
        <span className="score-label">Player O</span>
        <span className="score-value">{scores.O}</span>
      </div>
    </div>
  );
};
