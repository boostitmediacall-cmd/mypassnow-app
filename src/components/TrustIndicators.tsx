import { Shield, UserCheck, Clock, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function TrustIndicators() {
  const { t } = useLanguage();

  const indicators = [
    {
      icon: Shield,
      title: t('trustIndicators.securePayment'),
      description: t('trustIndicators.securePaymentDesc'),
    },
    {
      icon: UserCheck,
      title: t('trustIndicators.humanReview'),
      description: t('trustIndicators.humanReviewDesc'),
    },
    {
      icon: Clock,
      title: t('trustIndicators.support247'),
      description: t('trustIndicators.support247Desc'),
    },
    {
      icon: Lock,
      title: t('trustIndicators.dataProtection'),
      description: t('trustIndicators.dataProtectionDesc'),
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {indicators.map((indicator, index) => {
            const Icon = indicator.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-3"
              >
                <div className="w-14 h-14 rounded-full bg-success/10 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-success" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-heading font-semibold text-text-dark">
                  {indicator.title}
                </h3>
                <p className="text-sm text-text-grey">
                  {indicator.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
