import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui';

export function CallToAction() {
  const { t } = useLanguage();

  const scrollToProducts = () => {
    const element = document.getElementById('products');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          {t('cta.title')}
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          {t('cta.subtitle')}
        </p>
        <Button
          variant="cta"
          size="lg"
          onClick={scrollToProducts}
        >
          {t('cta.button')}
        </Button>
      </div>
    </section>
  );
}
