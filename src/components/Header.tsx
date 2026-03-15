import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLanguage, Language } from '../context/LanguageContext';
import { Button } from './ui';
import { FlagIcon } from './FlagIcon';

const languages: { code: Language; name: string }[] = [
  { code: 'fr', name: 'Français' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
  { code: 'de', name: 'Deutsch' },
  { code: 'pt', name: 'Português' },
];

const destinations = [
  { flag: '🇺🇸', label: 'ESTA — États-Unis', path: '/apply/esta' },
  { flag: '🇬🇧', label: 'ETA — Royaume-Uni', path: '/apply/eta-uk' },
  { flag: '🇨🇦', label: 'AVE — Canada', path: '/apply/ave-canada' },
  { flag: '🇦🇺', label: 'eVisitor — Australie', path: '/australia' },
  { flag: '🇳🇿', label: 'NZeTA — Nouvelle-Zélande', path: '/new-zealand' },
  { flag: '🇱🇰', label: 'ETA — Sri Lanka', path: '/apply/sri-lanka' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [destMenuOpen, setDestMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const destRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find(l => l.code === language) || languages[1];

  const navLinks = [
    { label: t('header.howItWorks'), section: 'how-it-works' },
    { label: 'FAQ', section: 'faq' },
    { label: t('header.contact'), section: 'contact' },
  ];

  const handleNavClick = (section: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: section } });
    } else {
      const element = document.getElementById(section);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (destRef.current && !destRef.current.contains(e.target as Node)) {
        setDestMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#1A7F5A] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <img
              src="/mypassnow-logo.png.png"
              alt="MyPassNow"
              className="navbar-logo"
            />
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => handleNavClick(link.section)}
                className="text-white/85 hover:text-white transition-colors font-medium"
              >
                {link.label}
              </button>
            ))}

            <div className="relative" ref={destRef}>
              <button
                onClick={() => setDestMenuOpen(!destMenuOpen)}
                className="flex items-center gap-1.5 text-white/85 hover:text-white transition-colors font-medium"
              >
                Destinations
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${destMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {destMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50">
                  {destinations.map((dest) => (
                    <Link
                      key={dest.path}
                      to={dest.path}
                      onClick={() => setDestMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 transition-colors font-medium"
                    >
                      <span className="text-base">{dest.flag}</span>
                      <span>{dest.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="hidden lg:flex items-center space-x-6">
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-2 text-white/85 hover:text-white transition-colors"
              >
                <FlagIcon code={currentLang.code} className="w-6 h-4" />
                <span className="font-medium text-white">{currentLang.code.toUpperCase()}</span>
              </button>

              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setLangMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-20">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left flex items-center space-x-3 hover:bg-primary-light transition-colors ${
                          language === lang.code ? 'bg-primary-light' : ''
                        }`}
                      >
                        <FlagIcon code={lang.code} className="w-6 h-4 flex-shrink-0" />
                        <span className="font-medium">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <a
              href={`tel:${t('header.phone')}`}
              className="text-white font-medium hover:text-white/80 transition-colors"
            >
              {t('header.phone')}
            </a>

            <Button variant="cta" onClick={() => handleNavClick('products')}>
              {t('header.startApplication')}
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-white/80 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-[#1A7F5A] z-40 overflow-y-auto">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => {
                  handleNavClick(link.section);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left text-lg font-medium text-white hover:text-white/80 transition-colors py-3 border-b border-white/20"
              >
                {link.label}
              </button>
            ))}

            <div className="py-2 border-b border-white/20">
              <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">Destinations</p>
              <div className="space-y-1">
                {destinations.map((dest) => (
                  <Link
                    key={dest.path}
                    to={dest.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-2.5 text-white hover:text-white/80 transition-colors font-medium"
                  >
                    <span className="text-base">{dest.flag}</span>
                    <span>{dest.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-2 rounded-lg flex items-center space-x-2 ${
                      language === lang.code
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-dark'
                    }`}
                  >
                    <FlagIcon code={lang.code} className="w-6 h-4" />
                    <span className="font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>

              <a
                href={`tel:${t('header.phone')}`}
                className="block text-center text-lg font-medium text-white py-3"
              >
                {t('header.phone')}
              </a>

              <Button
                variant="cta"
                fullWidth
                size="lg"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick('products');
                }}
              >
                {t('header.startApplication')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
