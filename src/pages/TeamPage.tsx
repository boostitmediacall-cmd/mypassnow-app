import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

export function TeamPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-8">
            {t('team.title')}
          </h1>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-6 text-text-medium leading-relaxed">
            <p className="text-lg">
              {t('team.intro')}
            </p>

            <p>
              {t('team.mission')}
            </p>

            <div className="pt-4">
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">
                {t('team.approachTitle')}
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('team.approach1')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('team.approach2')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('team.approach3')}</span>
                </li>
              </ul>
            </div>

            <p className="pt-4">
              {t('team.evolution')}
            </p>

            <p className="font-medium text-text-dark">
              {t('team.contact')}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
