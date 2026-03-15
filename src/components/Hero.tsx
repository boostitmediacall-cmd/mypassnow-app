import { useState } from 'react';
import { ArrowRight, Check, Globe, ChevronDown, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

type NationalityKey = {
  key: string;
  group: 'european' | 'australian' | 'uk' | 'other_vwp';
};

type Destination = {
  key: string;
  flag: string;
  value: string;
  groups: Array<'european' | 'australian' | 'uk' | 'other_vwp'>;
};

const nationalityKeys: NationalityKey[] = [
  { key: 'france', group: 'european' },
  { key: 'germany', group: 'european' },
  { key: 'spain', group: 'european' },
  { key: 'italy', group: 'european' },
  { key: 'portugal', group: 'european' },
  { key: 'belgium', group: 'european' },
  { key: 'netherlands', group: 'european' },
  { key: 'switzerland', group: 'european' },
  { key: 'austria', group: 'european' },
  { key: 'sweden', group: 'european' },
  { key: 'norway', group: 'european' },
  { key: 'denmark', group: 'european' },
  { key: 'finland', group: 'european' },
  { key: 'ireland', group: 'european' },
  { key: 'greece', group: 'european' },
  { key: 'poland', group: 'european' },
  { key: 'czechRepublic', group: 'european' },
  { key: 'hungary', group: 'european' },
  { key: 'romania', group: 'european' },
  { key: 'croatia', group: 'european' },
  { key: 'slovakia', group: 'european' },
  { key: 'slovenia', group: 'european' },
  { key: 'estonia', group: 'european' },
  { key: 'latvia', group: 'european' },
  { key: 'lithuania', group: 'european' },
  { key: 'luxembourg', group: 'european' },
  { key: 'malta', group: 'european' },
  { key: 'cyprus', group: 'european' },
  { key: 'bulgaria', group: 'european' },
  { key: 'iceland', group: 'european' },
  { key: 'liechtenstein', group: 'european' },
  { key: 'andorra', group: 'european' },
  { key: 'monaco', group: 'european' },
  { key: 'sanMarino', group: 'european' },
  { key: 'unitedKingdom', group: 'uk' },
  { key: 'australia', group: 'australian' },
  { key: 'newZealand', group: 'other_vwp' },
  { key: 'japan', group: 'other_vwp' },
  { key: 'southKorea', group: 'other_vwp' },
  { key: 'singapore', group: 'other_vwp' },
  { key: 'brunei', group: 'other_vwp' },
  { key: 'taiwan', group: 'other_vwp' },
  { key: 'chile', group: 'other_vwp' },
];

const destinationDefs: Destination[] = [
  { key: 'esta', flag: '🇺🇸', value: '/apply/esta', groups: ['european', 'australian', 'uk', 'other_vwp'] },
  { key: 'etaUk', flag: '🇬🇧', value: '/apply/eta-uk', groups: ['european', 'australian', 'other_vwp'] },
  { key: 'aveCanada', flag: '🇨🇦', value: '/apply/ave-canada', groups: ['european', 'australian', 'uk', 'other_vwp'] },
  { key: 'evisitorAustralia', flag: '🇦🇺', value: '/australia', groups: ['european', 'uk', 'other_vwp'] },
  { key: 'nzetaNewZealand', flag: '🇳🇿', value: '/new-zealand', groups: ['european', 'australian', 'uk', 'other_vwp'] },
  { key: 'etaSriLanka', flag: '🇱🇰', value: '/apply/sri-lanka', groups: ['european', 'australian', 'uk', 'other_vwp'] },
];

export function Hero() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedNationalityKey, setSelectedNationalityKey] = useState<NationalityKey | null>(null);
  const [selectedDestKey, setSelectedDestKey] = useState<Destination | null>(null);
  const [natOpen, setNatOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [natSearch, setNatSearch] = useState('');

  const getNatLabel = (key: string) => t(`hero.nationalities.${key}`);
  const getDestLabel = (key: string) => t(`hero.destinations.${key}`);

  const filteredNationalities = natSearch
    ? nationalityKeys.filter((n) => getNatLabel(n.key).toLowerCase().includes(natSearch.toLowerCase()))
    : nationalityKeys;

  const availableDestinations = selectedNationalityKey
    ? destinationDefs.filter((d) => d.groups.includes(selectedNationalityKey.group))
    : [];

  const handleSelectNationality = (nat: NationalityKey) => {
    setSelectedNationalityKey(nat);
    setSelectedDestKey(null);
    setNatOpen(false);
    setNatSearch('');
  };

  const handleSelectDestination = (dest: Destination) => {
    setSelectedDestKey(dest);
    setDestOpen(false);
  };

  const handleStart = () => {
    if (selectedDestKey) navigate(selectedDestKey.value);
  };

  return (
    <section className="relative bg-[#1A7F5A]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute right-0 top-0 w-full h-full opacity-5" viewBox="0 0 800 600" fill="none">
          <circle cx="600" cy="300" r="350" stroke="white" strokeWidth="1.5" />
          <circle cx="600" cy="300" r="280" stroke="white" strokeWidth="1" />
          <circle cx="600" cy="300" r="210" stroke="white" strokeWidth="0.8" />
          <circle cx="600" cy="300" r="140" stroke="white" strokeWidth="0.6" />
          <line x1="250" y1="300" x2="950" y2="300" stroke="white" strokeWidth="0.5" />
          <line x1="600" y1="-50" x2="600" y2="650" stroke="white" strokeWidth="0.5" />
        </svg>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute -top-12 right-1/4 w-48 h-48 rounded-full bg-white/5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 overflow-visible">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-stretch">

          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-full">
              <span>✈️</span>
              <span>{t('hero.privateService')}</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight font-heading">
                {t('hero.heroTitle1')}{' '}
                <span className="text-[#F5A623]">{t('hero.heroTitleHighlight')}</span>
              </h1>
              <p className="text-white/80 text-lg leading-relaxed max-w-lg">
                {t('hero.heroSubtitle')}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <button
                    onClick={() => { setNatOpen(!natOpen); setDestOpen(false); }}
                    className="w-full flex items-center justify-between bg-white rounded-xl shadow-lg px-4 py-3.5 text-left transition-all duration-200 hover:shadow-xl"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Globe className="w-4 h-4 text-[#1A7F5A] flex-shrink-0" />
                      <span className={`text-sm font-medium truncate ${selectedNationalityKey ? 'text-[#1e293b]' : 'text-gray-400'}`}>
                        {selectedNationalityKey ? getNatLabel(selectedNationalityKey.key) : t('hero.yourNationality')}
                      </span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${natOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {natOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                      <div className="p-2 border-b border-gray-100">
                        <input
                          type="text"
                          placeholder={t('hero.search')}
                          value={natSearch}
                          onChange={(e) => setNatSearch(e.target.value)}
                          autoFocus
                          className="w-full px-3 py-2 text-sm text-[#1e293b] placeholder-gray-400 bg-gray-50 rounded-lg outline-none focus:bg-white focus:ring-1 focus:ring-[#1A7F5A]/30"
                        />
                      </div>
                      <div className="max-h-52 overflow-y-auto">
                        {filteredNationalities.length > 0 ? (
                          filteredNationalities.map((nat) => (
                            <button
                              key={nat.key}
                              onMouseDown={() => handleSelectNationality(nat)}
                              className="w-full text-left px-4 py-2.5 text-sm text-[#1e293b] hover:bg-gray-50 transition-colors font-medium"
                            >
                              {getNatLabel(nat.key)}
                            </button>
                          ))
                        ) : (
                          <div className="px-4 py-4">
                            <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-lg p-3">
                              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                              <p className="text-xs text-amber-800 leading-relaxed">
                                {t('hero.visaRequired')}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative flex-1">
                  <button
                    onClick={() => { if (selectedNationalityKey) { setDestOpen(!destOpen); setNatOpen(false); } }}
                    disabled={!selectedNationalityKey}
                    className={`w-full flex items-center justify-between bg-white rounded-xl shadow-lg px-4 py-3.5 text-left transition-all duration-200 ${selectedNationalityKey ? 'hover:shadow-xl cursor-pointer' : 'opacity-60 cursor-not-allowed'}`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {selectedDestKey ? (
                        <span className="text-base flex-shrink-0">{selectedDestKey.flag}</span>
                      ) : (
                        <Globe className="w-4 h-4 text-[#1A7F5A] flex-shrink-0" />
                      )}
                      <span className={`text-sm font-medium truncate ${selectedDestKey ? 'text-[#1e293b]' : 'text-gray-400'}`}>
                        {selectedDestKey ? getDestLabel(selectedDestKey.key) : t('hero.yourDestination')}
                      </span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${destOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {destOpen && availableDestinations.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                      {availableDestinations.map((dest) => (
                        <button
                          key={dest.value}
                          onMouseDown={() => handleSelectDestination(dest)}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#1e293b] hover:bg-gray-50 transition-colors font-medium"
                        >
                          <span className="text-base">{dest.flag}</span>
                          <span>{getDestLabel(dest.key)}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={handleStart}
                disabled={!selectedDestKey}
                className="w-full flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#E09610] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold px-6 py-4 rounded-xl transition-all duration-200 text-base shadow-lg hover:shadow-xl"
              >
                {t('hero.startMyApplication')}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {[t('hero.processing24h'), t('hero.securePayment'), t('hero.support247')].map((item) => (
                <div key={item} className="flex items-center gap-2 text-white/90 text-sm font-medium">
                  <div className="w-5 h-5 rounded-full bg-[#F5A623] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center self-stretch relative">
            <img
              src="/mypassnow-hero-1920(1).png"
              alt="MyPassNow travel authorization illustration"
              className="w-full h-auto object-contain max-h-[560px]"
              style={{ imageRendering: 'auto' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
