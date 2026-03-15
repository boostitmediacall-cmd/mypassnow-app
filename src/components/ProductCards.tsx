import { useEffect, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { supabase, Product } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';

export function ProductCards() {
  const { t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .order('is_popular', { ascending: false });

      if (data) {
        setProducts(data);
      }
    }

    fetchProducts();
  }, []);

  const getFlagUrl = (countryCode: string) => {
    return `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`;
  };

  const getCountryCode = (country: string) => {
    const countryMap: { [key: string]: string } = {
      'United States': 'us',
      'United Kingdom': 'gb',
      'Canada': 'ca',
      'Australia': 'au',
      'New Zealand': 'nz',
      'Sri Lanka': 'lk',
      'India': 'in',
      'Turkey': 'tr',
      'Kenya': 'ke',
      'Egypt': 'eg',
    };
    return countryMap[country] || '';
  };

  const getProductUrl = (productCode: string) => {
    const code = productCode.toLowerCase();
    if (code === 'evisitor') return '/australia';
    if (code === 'nzeta') return '/new-zealand';
    return `/apply/${productCode}`;
  };

  return (
    <section id="products" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-heading mb-4">
            {t('products.title')}
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            {t('products.subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 overflow-visible flex flex-col cursor-pointer"
              onClick={() => product.is_available && (window.location.href = getProductUrl(product.code))}
            >
              {product.is_popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F5A623] text-white px-5 py-1.5 rounded-full text-xs font-bold shadow-md z-10 whitespace-nowrap tracking-wide uppercase">
                  {t('products.mostPopular')}
                </div>
              )}

              {!product.is_available && (
                <div className="absolute inset-0 bg-white/95 rounded-2xl flex items-center justify-center z-20">
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-400">{t('products.comingSoon')}</p>
                  </div>
                </div>
              )}

              <div className={`p-7 flex flex-col flex-1 ${product.is_popular ? 'pt-9' : ''}`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-10 rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                    <img
                      src={getFlagUrl(getCountryCode(product.country))}
                      alt={`${product.country} flag`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const emojiSpan = document.createElement('span');
                        emojiSpan.textContent = product.flag_emoji;
                        emojiSpan.className = 'text-3xl flex items-center justify-center w-full h-full';
                        e.currentTarget.parentNode?.appendChild(emojiSpan);
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 font-heading leading-tight">
                      {product.country}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">{product.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
                  <Clock className="w-3.5 h-3.5 text-[#1A7F5A]" />
                  <span>{t('products.processingTime')}</span>
                </div>

                {product.is_available && (
                  <div className="mt-auto">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = getProductUrl(product.code);
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#E09610] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 group-hover:shadow-md text-sm"
                    >
                      {t('products.apply')}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
