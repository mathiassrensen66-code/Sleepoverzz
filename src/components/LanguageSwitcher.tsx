import { Globe } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

export default function LanguageSwitcher() {
  const { t, language, setLanguage } = useI18n();
  const toggle = () => setLanguage(language === 'en' ? 'da' : 'en');

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-2 text-[#f0f4f8] hover:text-[#b8a9ff] transition-colors duration-200 font-semibold uppercase text-sm focus:outline-none focus:ring-2 focus:ring-[#b8a9ff]/50 focus:ring-offset-2 focus:ring-offset-[#0a1128] rounded px-2 py-1"
      aria-label={language === 'en' ? t('nav.switchToDanish') : t('nav.switchToEnglish')}
    >
      <Globe size={20} aria-hidden />
      <span>{language === 'en' ? 'DA' : 'EN'}</span>
    </button>
  );
}
