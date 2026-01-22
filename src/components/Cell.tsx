import type { CellValue } from '../types';

interface CellProps {
  value: CellValue;
  onClick: () => void;
  isWinningCell: boolean;
}

export const Cell = ({ value, onClick, isWinningCell }: CellProps) => {
  return (
    <button
      className={`cell ${isWinningCell ? 'winning' : ''} ${value ? 'filled' : ''}`}
      onClick={onClick}
      disabled={value !== null}
      aria-label={value || 'Empty cell'}
    >
      {value && <span className={`cell-value ${value.toLowerCase()}`}>{value}</span>}
    </button>
  );
};
