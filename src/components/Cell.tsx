import type { CellValue } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface CellProps {
  value: CellValue;
  onClick: () => void;
  isWinningCell: boolean;
}

export const Cell = ({ value, onClick, isWinningCell }: CellProps) => {
  const { t } = useLanguage();

  return (
    <button
      className={`cell ${isWinningCell ? 'winning' : ''} ${value ? 'filled' : ''}`}
      onClick={onClick}
      disabled={value !== null}
      aria-label={value || t.accessibility.emptyCell}
    >
      {value && <span className={`cell-value ${value.toLowerCase()}`}>{value}</span>}
    </button>
  );
};
