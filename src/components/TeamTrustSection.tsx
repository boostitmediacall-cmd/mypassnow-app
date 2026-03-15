import { UserCheck, AlertCircle, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function TeamTrustSection() {
  const { t } = useLanguage();

  const trustPoints = [
    {
      icon: UserCheck,
      label: t('humanReview.feature1Label'),
      description: t('humanReview.feature1Desc'),
    },
    {
      icon: AlertCircle,
      label: t('humanReview.feature2Label'),
      description: t('humanReview.feature2Desc'),
    },
    {
      icon: MessageCircle,
      label: t('humanReview.feature3Label'),
      description: t('humanReview.feature3Desc'),
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full mb-6"
              style={{ backgroundColor: '#E8F5F0', color: '#1A7F5A' }}
            >
              {t('humanReview.badge')}
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-5 leading-tight">
              {t('humanReview.title')}
            </h2>

            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              {t('humanReview.description')}
            </p>

            <div className="space-y-5">
              {trustPoints.map(({ icon: Icon, label, description }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#E8F5F0' }}
                  >
                    <Icon className="w-5 h-5" style={{ color: '#1A7F5A' }} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-0.5">{label}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, #E8F5F0 0%, #d1ede3 100%)',
                transform: 'translate(12px, 12px)',
              }}
            />
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt={t('humanReview.title')}
                className="w-full h-full object-cover"
                style={{ aspectRatio: '4/3' }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(26,127,90,0.15) 0%, transparent 60%)',
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white rounded-xl px-5 py-4 shadow-lg flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#E8F5F0' }}
                >
                  <UserCheck className="w-5 h-5" style={{ color: '#1A7F5A' }} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t('humanReview.badgeTitle')}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{t('humanReview.badgeSubtitle')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
