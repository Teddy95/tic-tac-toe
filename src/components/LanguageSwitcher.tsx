import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/translations';

export const LanguageSwitcher = () => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    const newLang: Language = language === 'en' ? 'de' : 'en';
    setLanguage(newLang);
  };

  return (
    <button
      className="language-switcher"
      onClick={toggleLanguage}
      aria-label={t.accessibility.languageSwitch}
      title={t.accessibility.languageSwitch}
    >
      <span className="flag">{language === 'en' ? '🇩🇪' : '🇬🇧'}</span>
      <span className="lang-code">{language === 'en' ? 'DE' : 'EN'}</span>
    </button>
  );
};
