import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

export function BlogPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-8">
            {t('blog.title')}
          </h1>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-6 text-text-medium leading-relaxed">
            <p className="text-lg">
              {t('blog.intro')}
            </p>

            <div className="pt-4">
              <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">
                {t('blog.upcomingTitle')}
              </h2>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('blog.topic1')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('blog.topic2')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('blog.topic3')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('blog.topic4')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('blog.topic5')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">•</span>
                  <span>{t('blog.topic6')}</span>
                </li>
              </ul>
            </div>

            <p className="pt-4 text-lg font-medium text-text-dark">
              {t('blog.coming')}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
