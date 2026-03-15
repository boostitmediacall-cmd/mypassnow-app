import { FileText, UserCheck, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      number: '01',
      icon: FileText,
      title: t('howItWorks.step1Title'),
      subtitle: t('howItWorks.step1Time'),
      description: t('howItWorks.step1Desc'),
    },
    {
      number: '02',
      icon: UserCheck,
      title: t('howItWorks.step2Title'),
      subtitle: t('howItWorks.step2Badge'),
      description: t('howItWorks.step2Desc'),
    },
    {
      number: '03',
      icon: Mail,
      title: t('howItWorks.step3Title'),
      subtitle: t('howItWorks.step3Badge'),
      description: t('howItWorks.step3Desc'),
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-heading mb-4">
            {t('howItWorks.title')}
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 bg-gradient-to-r from-[#1A7F5A]/20 via-[#1A7F5A]/40 to-[#1A7F5A]/20" />

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative flex flex-col items-center text-center">
                  <div className="relative mb-5 sm:mb-6">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#E8F5F0] flex items-center justify-center relative z-10">
                      <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-[#1A7F5A]" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-[#F5A623] flex items-center justify-center z-20 shadow-lg">
                      <span className="text-white text-xs font-bold">{step.number}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 bg-[#E8F5F0] text-[#1A7F5A] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {step.subtitle}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 font-heading mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-sm max-w-xs">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
