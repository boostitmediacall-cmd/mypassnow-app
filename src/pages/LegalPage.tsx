import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

export function LegalPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-8">
            {t('legal.title')}
          </h1>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-10 text-text-medium leading-relaxed">

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('legal.s1Title')}</h2>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  <tr className="py-2">
                    <td className="py-2 font-medium text-text-dark w-48">{t('legal.s1CompanyName')}</td>
                    <td className="py-2">MyPassNow LLC</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-medium text-text-dark">{t('legal.s1Address')}</td>
                    <td className="py-2">{t('legal.s1AddressValue')}</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-medium text-text-dark">{t('legal.s1Email')}</td>
                    <td className="py-2">
                      <a href="mailto:contact@mypassnow.com" className="text-primary hover:text-primary-dark transition-colors">
                        contact@mypassnow.com
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 font-medium text-text-dark">{t('legal.s1Phone')}</td>
                    <td className="py-2">+33 972 232 748</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('legal.s2Title')}</h2>
              <p>{t('legal.s2')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('legal.s3Title')}</h2>
              <p className="mb-3">{t('legal.s3p1')}</p>
              <p className="mb-3">{t('legal.s3p2')}</p>
              <p>{t('legal.s3p3')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('legal.s4Title')}</h2>
              <p>{t('legal.s4')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('legal.s5Title')}</h2>
              <p>{t('legal.s5')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('legal.s6Title')}</h2>
              <p>{t('legal.s6')}</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{t('legal.s7Title')}</h2>
              <p>
                {t('legal.s7')}{' '}
                <a href="mailto:contact@mypassnow.com" className="text-primary hover:text-primary-dark transition-colors">
                  contact@mypassnow.com
                </a>
              </p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
