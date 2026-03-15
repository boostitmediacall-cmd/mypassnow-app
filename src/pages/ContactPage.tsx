import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { Mail } from 'lucide-react';

export function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-8">
            {t('contact.title')}
          </h1>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-8">
            <p className="text-lg text-text-medium leading-relaxed">
              {t('contact.intro')}
            </p>

            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">
                {t('contact.helpTitle')}
              </h2>
              <ul className="space-y-2 text-text-medium">
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('contact.help1')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('contact.help2')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('contact.help3')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('contact.help4')}</span>
                </li>
              </ul>
            </div>

            <div className="bg-primary-light/20 rounded-lg p-6">
              <h2 className="font-heading text-xl font-semibold text-text-dark mb-3">
                {t('contact.emailTitle')}
              </h2>
              <a
                href="mailto:support@mypassnow.com"
                className="flex items-center text-primary hover:text-primary-dark transition-colors text-lg font-medium"
              >
                <Mail className="w-5 h-5 mr-2" />
                support@mypassnow.com
              </a>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-text-dark mb-3">
                {t('contact.companyTitle')}
              </h2>
              <p className="text-text-medium">MyPassNow LLC</p>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-text-medium italic">
                {t('contact.disclaimer')}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
