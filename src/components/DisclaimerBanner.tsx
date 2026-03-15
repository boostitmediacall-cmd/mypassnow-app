import { useLanguage } from '../context/LanguageContext';
import { AlertCircle } from 'lucide-react';

export function DisclaimerBanner() {
  const { t } = useLanguage();

  return (
    <div className="bg-primary-light border-t border-b border-primary/20 py-4 px-4">
      <div className="max-w-4xl mx-auto flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <p className="text-sm text-text-dark leading-relaxed">
          {t('disclaimer.main')}
        </p>
      </div>
    </div>
  );
}
