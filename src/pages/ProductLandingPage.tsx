import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { InlineLeadCapture } from '../components/InlineLeadCapture';
import { Footer } from '../components/Footer';
import { ProductIntroCard } from '../components/ProductIntroCard';
import { useLanguage } from '../context/LanguageContext';
import { supabase, Product } from '../lib/supabase';
import { Clock, CheckCircle, Shield } from 'lucide-react';

interface ProductConfig {
  title: string;
  subtitle: string;
  infoBoxes: [
    { label: string; value: string },
    { label: string; value: string },
    { label: string; value: string }
  ];
}

const productConfigs: Record<string, ProductConfig> = {
  esta: {
    title: 'ESTA États-Unis — Demande en ligne',
    subtitle: 'Autorisation de voyage obligatoire pour les États-Unis. Séjour jusqu\'à 90 jours — Validité 2 ans.',
    infoBoxes: [
      { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
      { label: 'Validité', value: '2 ans / entrées multiples' },
      { label: 'Délai de traitement', value: 'Sous 24h' },
    ],
  },
  'eta-uk': {
    title: 'ETA Royaume-Uni — Demande en ligne',
    subtitle: 'Autorisation électronique obligatoire pour le Royaume-Uni. Séjour jusqu\'à 6 mois.',
    infoBoxes: [
      { label: 'Frais gouvernementaux', value: 'Inclus' },
      { label: 'Validité', value: '2 ans / entrées multiples' },
      { label: 'Délai', value: 'Sous 24h' },
    ],
  },
  'ave-canada': {
    title: 'AVE Canada — Demande en ligne',
    subtitle: 'Autorisation de voyage électronique obligatoire pour le Canada. Vols et transit.',
    infoBoxes: [
      { label: 'Frais gouvernementaux', value: 'Inclus' },
      { label: 'Validité', value: '5 ans / entrées multiples' },
      { label: 'Délai', value: 'Sous 24h' },
    ],
  },
  evisitor: {
    title: 'eVisitor Australie — Demande en ligne',
    subtitle: 'Visa électronique gratuit pour les ressortissants européens. Séjour 3 mois.',
    infoBoxes: [
      { label: 'Frais gouvernementaux', value: 'Gratuits' },
      { label: 'Validité', value: '12 mois / entrées multiples' },
      { label: 'Délai', value: 'Sous 24h' },
    ],
  },
  nzeta: {
    title: 'NZeTA Nouvelle-Zélande — Demande en ligne',
    subtitle: 'Autorisation électronique obligatoire pour la Nouvelle-Zélande. Séjour 3 mois.',
    infoBoxes: [
      { label: 'Frais gouvernementaux', value: 'Inclus' },
      { label: 'Validité', value: '2 ans / entrées multiples' },
      { label: 'Délai', value: 'Sous 24h' },
    ],
  },
  'sri-lanka': {
    title: 'ETA Sri Lanka — Demande en ligne',
    subtitle: 'Visa électronique obligatoire pour le Sri Lanka. Séjour jusqu\'à 30 jours.',
    infoBoxes: [
      { label: 'Frais gouvernementaux', value: 'Inclus' },
      { label: 'Validité', value: '6 mois' },
      { label: 'Délai', value: 'Sous 24h' },
    ],
  },
};

export function ProductLandingPage() {
  const { productCode } = useParams<{ productCode: string }>();
  const { t } = useLanguage();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      if (!productCode) return;

      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('code', productCode)
        .single();

      if (data) {
        setProduct(data);
      }
    }

    fetchProduct();
  }, [productCode]);

  const scrollToForm = () => {
    const el = document.getElementById('lead-form');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-text-grey">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  const config = productCode ? productConfigs[productCode] : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <DisclaimerBanner />

      <section className="py-12 sm:py-16 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl sm:text-7xl mb-4 sm:mb-6">{product.flag_emoji}</div>
          <h1 className="text-2xl sm:text-5xl font-heading font-bold mb-3 sm:mb-4 leading-tight">
            {product.name} - {product.country}
          </h1>
          <p className="text-base sm:text-2xl mb-6 sm:mb-8 text-white/90">
            {t('landing.privateAssistance')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-base sm:text-lg">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>{product.processing_time}</span>
            </div>
            <div className="text-3xl sm:text-4xl font-heading font-bold">
              €{product.price_eur}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {config && (
            <div className="bg-white rounded-2xl shadow-md mb-8 overflow-hidden">
              <div className="flex flex-col md:flex-row gap-0">
                <div className="flex-[2] p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-2xl flex-shrink-0">🛂</div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                      {config.title}
                    </h2>
                  </div>
                  <p className="text-gray-500 mb-5 leading-relaxed">
                    {config.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#E8F5F0] text-primary px-3 py-1.5 rounded-full text-xs font-semibold">⏱ Traitement 24h</span>
                    <span className="bg-[#E8F5F0] text-primary px-3 py-1.5 rounded-full text-xs font-semibold">👤 Vérification humaine</span>
                    <span className="bg-[#E8F5F0] text-primary px-3 py-1.5 rounded-full text-xs font-semibold">🔒 Paiement sécurisé</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-row md:flex-col gap-0 border-t md:border-t-0 md:border-l border-[#E8F5F0] divide-x md:divide-x-0 md:divide-y divide-[#E8F5F0]">
                  <div className="flex-1 px-5 py-4">
                    <div className="text-xs text-gray-400 mb-1">Frais gouvernementaux</div>
                    <div className="font-bold text-primary text-sm">{config.infoBoxes[0].value}</div>
                  </div>
                  <div className="flex-1 px-5 py-4">
                    <div className="text-xs text-gray-400 mb-1">Validité</div>
                    <div className="font-bold text-gray-900 text-sm">{config.infoBoxes[1].value}</div>
                  </div>
                  <div className="flex-1 px-5 py-4">
                    <div className="text-xs text-gray-400 mb-1">Délai de traitement</div>
                    <div className="font-bold text-gray-900 text-sm">{config.infoBoxes[2].value}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {productCode && (
            <InlineLeadCapture productCode={productCode} />
          )}

          <div className="grid md:grid-cols-3 gap-5 sm:gap-8 mb-12 sm:mb-16">
            <div className="bg-white rounded-xl p-6 sm:p-8 text-center shadow-sm">
              <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-success mx-auto mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-heading font-bold mb-2">
                {t('landing.benefit1Title')}
              </h3>
              <p className="text-text-grey text-sm sm:text-base">
                {t('landing.benefit1Text')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 sm:p-8 text-center shadow-sm">
              <Shield className="w-10 h-10 sm:w-12 sm:h-12 text-primary mx-auto mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-heading font-bold mb-2">
                {t('landing.benefit2Title')}
              </h3>
              <p className="text-text-grey text-sm sm:text-base">
                {t('landing.benefit2Text')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 sm:p-8 text-center shadow-sm">
              <Clock className="w-10 h-10 sm:w-12 sm:h-12 text-cta mx-auto mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-heading font-bold mb-2">
                {t('landing.benefit3Title')}
              </h3>
              <p className="text-text-grey text-sm sm:text-base">
                {t('landing.benefit3Text')}
              </p>
            </div>
          </div>

        </div>
      </section>

      <DisclaimerBanner />
      <Footer />
    </div>
  );
}
