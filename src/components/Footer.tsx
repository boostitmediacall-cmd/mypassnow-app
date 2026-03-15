import { Facebook, Linkedin, Youtube, Twitter, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  const companyLinks = [
    { label: t('footer.about'), href: '/about' },
    { label: t('footer.team'), href: '/team' },
    { label: t('footer.blog'), href: '/blog' },
    { label: t('header.contact'), href: '/contact' },
  ];

  const destinationLinks = [
    { label: '🇺🇸 ESTA États-Unis', href: '/esta-usa' },
    { label: '🇨🇦 AVE Canada', href: '/eta-canada' },
    { label: '🇬🇧 ETA Royaume-Uni', href: '/eta-uk' },
    { label: '🇦🇺 eVisitor Australie', href: '/evisitor-australia' },
    { label: '🇳🇿 NZeTA Nouvelle-Zélande', href: '/eta-new-zealand' },
    { label: '🇰🇷 K-ETA Corée du Sud', href: '/eta-south-korea' },
    { label: '🇹🇷 e-Visa Turquie', href: '/evisa-turkey' },
    { label: '🇮🇳 e-Visa Inde', href: '/evisa-india' },
    { label: '🇪🇬 e-Visa Égypte', href: '/evisa-egypt' },
    { label: '🇻🇳 e-Visa Vietnam', href: '/evisa-vietnam' },
  ];

  const legalLinks = [
    { label: t('footer.legal'), href: '/legal' },
    { label: t('footer.terms'), href: '/terms' },
    { label: t('footer.privacy'), href: '/privacy' },
    { label: t('footer.refund'), href: '/refund' },
    { label: t('footer.cookies'), href: '/cookies' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-text-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div>
            <div className="mb-4">
              <img
                src="/mypassnow-logo.png.png"
                alt="MyPassNow"
                className="footer-logo brightness-0 invert"
              />
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              {t('footer.companyTitle')}
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              {t('footer.legalTitle')}
            </h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              Destinations
            </h4>
            <ul className="space-y-2">
              {destinationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-6">
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='40' viewBox='0 0 60 40'%3E%3Crect fill='%231A1F71' width='60' height='40' rx='4'/%3E%3Ctext x='30' y='25' font-family='Arial' font-size='12' fill='white' text-anchor='middle'%3EVISA%3C/text%3E%3C/svg%3E"
              alt="Visa"
              className="h-8"
            />
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='40' viewBox='0 0 60 40'%3E%3Crect fill='%23EB001B' width='30' height='40' rx='4'/%3E%3Crect fill='%23F79E1B' x='30' width='30' height='40' rx='4'/%3E%3C/svg%3E"
              alt="Mastercard"
              className="h-8"
            />
            <img
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='40' viewBox='0 0 60 40'%3E%3Crect fill='%23006FCF' width='60' height='40' rx='4'/%3E%3Ctext x='30' y='25' font-family='Arial' font-size='10' fill='white' text-anchor='middle'%3EAMEX%3C/text%3E%3C/svg%3E"
              alt="American Express"
              className="h-8"
            />
            <div className="px-4 py-2 bg-white/10 rounded text-sm">
              SSL Secure
            </div>
          </div>

          <p className="text-center text-white/60 text-sm">
            {t('footer.copyright')}
          </p>
        </div>
      </div>

      <div style={{ backgroundColor: '#F8F8F8' }}>
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '24px 16px',
            textAlign: 'center',
            fontSize: '12px',
            color: '#666',
            lineHeight: '1.7',
          }}
        >
          {t('footer.disclaimer').split('\n\n').map((paragraph, i) => (
            <p key={i} style={{ marginBottom: i < t('footer.disclaimer').split('\n\n').length - 1 ? '12px' : '0' }}>
              {paragraph.split('\n').map((line, j, arr) => (
                j < arr.length - 1 ? <span key={j}>{line}<br /></span> : <span key={j}>{line}</span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </footer>
  );
}
