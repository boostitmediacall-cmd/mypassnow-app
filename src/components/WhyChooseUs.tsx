import { Clock, UserCheck, Lock, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function WhyChooseUs() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Clock,
      title: t('whyChoose.speed'),
      description: t('whyChoose.speedDesc'),
    },
    {
      icon: UserCheck,
      title: t('whyChoose.human'),
      description: t('whyChoose.humanDesc'),
    },
    {
      icon: Lock,
      title: t('whyChoose.security'),
      description: t('whyChoose.securityDesc'),
    },
    {
      icon: RotateCcw,
      title: t('whyChoose.guarantee'),
      description: t('whyChoose.guaranteeDesc'),
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#1A7F5A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-4">
            {t('whyChoose.title')}
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            {t('whyChoose.subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:bg-white/15 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F5A623] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white font-heading mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
