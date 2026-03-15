import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

export function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-2">
            {t('privacy.title')}
          </h1>
          <p className="text-text-medium mb-8">{t('privacy.lastUpdated')}</p>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-10 text-text-medium leading-relaxed">

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('privacy.s1Title')}</h2>
              <p>{t('privacy.s1')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('privacy.s2Title')}</h2>
              <p className="mb-3">{t('privacy.s2Intro')}</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s2li1Title')}</strong> {t('privacy.s2li1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s2li2Title')}</strong> {t('privacy.s2li2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s2li3Title')}</strong> {t('privacy.s2li3')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s2li4Title')}</strong> {t('privacy.s2li4')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s2li5Title')}</strong> {t('privacy.s2li5')}</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('privacy.s3Title')}</h2>
              <p className="mb-3">{t('privacy.s3Intro')}</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('privacy.s3li1')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('privacy.s3li2')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('privacy.s3li3')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('privacy.s3li4')}
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('privacy.s4Title')}</h2>
              <p>{t('privacy.s4')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('privacy.s5Title')}</h2>
              <p className="mb-3">{t('privacy.s5Intro')}</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s5li1Title')}</strong> {t('privacy.s5li1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s5li2Title')}</strong> {t('privacy.s5li2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s5li3Title')}</strong> {t('privacy.s5li3')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s5li4Title')}</strong> {t('privacy.s5li4')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>{t('privacy.s5li5Title')}</strong> {t('privacy.s5li5')}</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('privacy.s6Title')}</h2>
              <p>{t('privacy.s6')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('privacy.s7Title')}</h2>
              <p>{t('privacy.s7')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('privacy.s8Title')}</h2>
              <p>
                {t('privacy.s8')}{' '}
                <a href="mailto:contact@mypassnow.com" className="text-primary hover:text-primary-dark transition-colors">
                  contact@mypassnow.com
                </a>
                . {t('privacy.s8p2')}
              </p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
