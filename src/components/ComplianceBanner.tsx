import { useState } from 'react';
import { X, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function ComplianceBanner() {
  const [visible, setVisible] = useState(true);
  const { t } = useLanguage();

  if (!visible) return null;

  return (
    <div className="bg-primary-dark text-white py-3 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <Lock className="w-4 h-4 mr-2 flex-shrink-0" />
        <p className="text-sm sm:text-base text-center">
          {t('compliance.banner')}
        </p>
        <button
          onClick={() => setVisible(false)}
          className="ml-4 p-1 hover:bg-white/10 rounded transition-colors flex-shrink-0"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
