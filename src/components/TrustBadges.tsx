import { Lock, Shield, Clock, Database } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function TrustBadges() {
  const { t } = useLanguage();

  const badges = [
    { icon: Lock, title: t('trustBadges.stripe'), subtitle: t('trustBadges.stripeSubtitle') },
    { icon: Shield, title: t('trustBadges.ssl'), subtitle: t('trustBadges.sslSubtitle') },
    { icon: Clock, title: t('trustBadges.available'), subtitle: t('trustBadges.availableSubtitle') },
    { icon: Database, title: t('trustBadges.gdpr'), subtitle: t('trustBadges.gdprSubtitle') },
  ];

  return (
    <section className="py-6 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100"
              >
                <div className="w-10 h-10 rounded-lg bg-[#E8F5F0] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#1A7F5A]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800 leading-tight">{badge.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{badge.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
