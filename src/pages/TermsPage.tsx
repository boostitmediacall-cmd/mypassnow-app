import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

export function TermsPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-2">
            {t('terms.title')}
          </h1>
          <p className="text-text-medium mb-8">{t('terms.lastUpdated')}</p>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-10 text-text-medium leading-relaxed">

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s1Title')}</h2>
              <p>{t('terms.s1')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s2Title')}</h2>
              <p className="mb-3">{t('terms.s2p1')}</p>
              <p className="mb-3">{t('terms.s2p2')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s3Title')}</h2>
              <p className="mb-3">{t('terms.s3Intro')}</p>
              <ul className="space-y-2 mb-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('terms.s3li1')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('terms.s3li2')}
                </li>
              </ul>
              <p>{t('terms.s3p')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s4Title')}</h2>
              <p className="mb-3">{t('terms.s4p1')}</p>
              <p>{t('terms.s4p2')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s5Title')}</h2>
              <p className="mb-3">{t('terms.s5Intro')}</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('terms.s5li1')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('terms.s5li2')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('terms.s5li3')}
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s6Title')}</h2>
              <p className="mb-3">{t('terms.s6p1')}</p>
              <p>
                {t('terms.s6p2')}{' '}
                <a href="mailto:contact@mypassnow.com" className="text-primary hover:text-primary-dark transition-colors">
                  contact@mypassnow.com
                </a>.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s7Title')}</h2>
              <p>{t('terms.s7')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s8Title')}</h2>
              <p>{t('terms.s8')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('terms.s9Title')}</h2>
              <p>
                {t('terms.s9')}{' '}
                <a href="mailto:contact@mypassnow.com" className="text-primary hover:text-primary-dark transition-colors">
                  contact@mypassnow.com
                </a>
                {' '}— Tél. : +33 972 232 748
              </p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
