import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-8">
            {t('about.title')}
          </h1>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-6 text-text-medium leading-relaxed">
            <p className="text-lg">
              {t('about.intro')}
            </p>

            <p>
              {t('about.services')}
            </p>

            <p>
              {t('about.mission')}
            </p>

            <p className="font-medium text-text-dark">
              {t('about.disclaimer')}
            </p>

            <div className="pt-6">
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">
                {t('about.valuesTitle')}
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">✓</span>
                  <span>{t('about.value1')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">✓</span>
                  <span>{t('about.value2')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">✓</span>
                  <span>{t('about.value3')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">✓</span>
                  <span>{t('about.value4')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">✓</span>
                  <span>{t('about.value5')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
