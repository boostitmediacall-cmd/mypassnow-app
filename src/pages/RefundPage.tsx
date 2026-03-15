import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

export function RefundPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-2">
            {t('refund.title')}
          </h1>
          <p className="text-text-medium mb-8">{t('refund.lastUpdated')}</p>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-10 text-text-medium leading-relaxed">

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('refund.s1Title')}</h2>
              <p className="mb-3">{t('refund.s1p1')}</p>
              <p>{t('refund.s1p2')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('refund.s2Title')}</h2>
              <p className="mb-3">{t('refund.s2Intro')}</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('refund.s2li1')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('refund.s2li2')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('refund.s2li3')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('refund.s2li4')}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {t('refund.s2li5')}
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('refund.s3Title')}</h2>
              <p className="mb-3">{t('refund.s3Intro')}</p>
              <ol className="space-y-2 list-decimal list-inside">
                <li>
                  {t('refund.s3li1')}{' '}
                  <a href="mailto:contact@mypassnow.com" className="text-primary hover:text-primary-dark transition-colors">
                    contact@mypassnow.com
                  </a>
                </li>
                <li>{t('refund.s3li2')}</li>
                <li>{t('refund.s3li3')}</li>
              </ol>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('refund.s4Title')}</h2>
              <p>{t('refund.s4')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('refund.s5Title')}</h2>
              <p>{t('refund.s5')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('refund.s6Title')}</h2>
              <p>
                {t('refund.s6')}{' '}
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
