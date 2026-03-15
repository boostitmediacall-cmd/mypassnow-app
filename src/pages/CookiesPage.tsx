import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

interface TableRow {
  type: string;
  purpose: string;
  duration: string;
}

const cookieContent: Record<string, {
  title: string;
  updated: string;
  sections: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    table?: { headers: string[]; rows: TableRow[] };
    footer?: string;
  }[];
}> = {
  fr: {
    title: 'Politique de cookies',
    updated: 'Dernière mise à jour : mars 2025',
    sections: [
      { heading: '1. Qu\'est-ce qu\'un cookie ?', paragraphs: ['Un cookie est un petit fichier texte déposé sur votre terminal lors de votre visite sur notre site. Il permet au site de mémoriser certaines informations sur votre navigation afin d\'améliorer votre expérience.'] },
      { heading: '2. Cookies techniques uniquement', paragraphs: ['MyPassNow utilise exclusivement des cookies techniques et fonctionnels, strictement nécessaires au bon fonctionnement du site.', 'Ils permettent notamment :'], bullets: ['La mémorisation de vos préférences de langue et de navigation', 'La sécurisation de votre session lors du remplissage du formulaire', 'La conservation temporaire des données de votre dossier en cours de saisie'] },
      { heading: '3. Absence de cookies publicitaires tiers', paragraphs: ['MyPassNow n\'utilise aucun cookie publicitaire, de traçage ou d\'analyse comportementale provenant de tiers.'] },
      { heading: '4. Cookies Stripe (paiement sécurisé)', paragraphs: ['Lors du processus de paiement, notre prestataire Stripe peut déposer des cookies sur votre terminal. Ces cookies sont nécessaires à la sécurisation et au traitement des transactions financières.'] },
      { heading: '5. Durée de conservation des cookies', table: { headers: ['Type de cookie', 'Finalité', 'Durée'], rows: [{ type: 'Session', purpose: 'Sécurité et fonctionnement', duration: 'Fin de session' }, { type: 'Préférences', purpose: 'Langue et paramètres', duration: '12 mois' }, { type: 'Stripe', purpose: 'Paiement sécurisé', duration: 'Variable (défini par Stripe)' }] } },
      { heading: '6. Gérer vos cookies', paragraphs: ['Vous pouvez à tout moment configurer votre navigateur pour refuser ou supprimer les cookies :'], bullets: ['Google Chrome : Paramètres > Confidentialité et sécurité > Cookies', 'Mozilla Firefox : Options > Vie privée et sécurité', 'Safari : Préférences > Confidentialité', 'Microsoft Edge : Paramètres > Cookies et autorisations de site'], footer: 'Notez que la désactivation des cookies techniques peut affecter le bon fonctionnement du site.' },
      { heading: '7. Contact', paragraphs: ['Pour toute question relative à notre politique de cookies : contact@mypassnow.com'] },
    ],
  },
  en: {
    title: 'Cookie Policy',
    updated: 'Last updated: March 2025',
    sections: [
      { heading: '1. What is a cookie?', paragraphs: ['A cookie is a small text file placed on your device when you visit our website. It allows the site to remember certain information about your browsing to improve your experience.'] },
      { heading: '2. Technical cookies only', paragraphs: ['MyPassNow uses exclusively technical and functional cookies, strictly necessary for the proper functioning of the site.', 'They allow in particular:'], bullets: ['Remembering your language and navigation preferences', 'Securing your session when filling out forms', 'Temporarily saving your application data during input'] },
      { heading: '3. No third-party advertising cookies', paragraphs: ['MyPassNow does not use any advertising, tracking, or behavioral analysis cookies from third parties.'] },
      { heading: '4. Stripe cookies (secure payment)', paragraphs: ['During the payment process, our provider Stripe may place cookies on your device. These cookies are necessary for securing and processing financial transactions.'] },
      { heading: '5. Cookie retention periods', table: { headers: ['Cookie type', 'Purpose', 'Duration'], rows: [{ type: 'Session', purpose: 'Security and functionality', duration: 'End of session' }, { type: 'Preferences', purpose: 'Language and settings', duration: '12 months' }, { type: 'Stripe', purpose: 'Secure payment', duration: 'Variable (set by Stripe)' }] } },
      { heading: '6. Managing your cookies', paragraphs: ['You can configure your browser at any time to refuse or delete cookies:'], bullets: ['Google Chrome: Settings > Privacy and security > Cookies', 'Mozilla Firefox: Options > Privacy and Security', 'Safari: Preferences > Privacy', 'Microsoft Edge: Settings > Cookies and site permissions'], footer: 'Note that disabling technical cookies may affect the proper functioning of the site.' },
      { heading: '7. Contact', paragraphs: ['For any question about our cookie policy: contact@mypassnow.com'] },
    ],
  },
  es: {
    title: 'Política de Cookies',
    updated: 'Última actualización: marzo 2025',
    sections: [
      { heading: '1. ¿Qué es una cookie?', paragraphs: ['Una cookie es un pequeño archivo de texto depositado en tu dispositivo cuando visitas nuestro sitio.'] },
      { heading: '2. Solo cookies técnicas', paragraphs: ['MyPassNow utiliza exclusivamente cookies técnicas y funcionales.', 'Permiten en particular:'], bullets: ['Recordar tus preferencias de idioma y navegación', 'Asegurar tu sesión durante el relleno de formularios', 'Guardar temporalmente los datos de tu solicitud'] },
      { heading: '3. Ausencia de cookies publicitarias de terceros', paragraphs: ['MyPassNow no utiliza ninguna cookie publicitaria, de seguimiento o de análisis de comportamiento de terceros.'] },
      { heading: '4. Cookies de Stripe (pago seguro)', paragraphs: ['Durante el proceso de pago, Stripe puede depositar cookies en tu dispositivo para procesar transacciones financieras de forma segura.'] },
      { heading: '5. Duración de conservación de las cookies', table: { headers: ['Tipo de cookie', 'Finalidad', 'Duración'], rows: [{ type: 'Sesión', purpose: 'Seguridad y funcionamiento', duration: 'Fin de sesión' }, { type: 'Preferencias', purpose: 'Idioma y parámetros', duration: '12 meses' }, { type: 'Stripe', purpose: 'Pago seguro', duration: 'Variable (definido por Stripe)' }] } },
      { heading: '6. Gestionar tus cookies', paragraphs: ['Puedes configurar tu navegador para rechazar o eliminar las cookies:'], bullets: ['Google Chrome: Configuración > Privacidad y seguridad > Cookies', 'Mozilla Firefox: Opciones > Privacidad y seguridad', 'Safari: Preferencias > Privacidad', 'Microsoft Edge: Configuración > Cookies y permisos del sitio'], footer: 'Deshabilitar las cookies técnicas puede afectar al correcto funcionamiento del sitio.' },
      { heading: '7. Contacto', paragraphs: ['Para cualquier consulta: contact@mypassnow.com'] },
    ],
  },
  it: {
    title: 'Informativa sui Cookie',
    updated: 'Ultimo aggiornamento: marzo 2025',
    sections: [
      { heading: '1. Cosa è un cookie?', paragraphs: ['Un cookie è un piccolo file di testo depositato sul tuo dispositivo quando visiti il nostro sito.'] },
      { heading: '2. Solo cookie tecnici', paragraphs: ['MyPassNow utilizza esclusivamente cookie tecnici e funzionali.', 'Permettono in particolare:'], bullets: ['Ricordare le tue preferenze di lingua e navigazione', 'Proteggere la tua sessione durante la compilazione dei moduli', 'Salvare temporaneamente i dati della tua domanda'] },
      { heading: '3. Assenza di cookie pubblicitari di terze parti', paragraphs: ['MyPassNow non utilizza alcun cookie pubblicitario, di tracciamento o di analisi comportamentale di terze parti.'] },
      { heading: '4. Cookie Stripe (pagamento sicuro)', paragraphs: ['Durante il processo di pagamento, Stripe può depositare cookie sul tuo dispositivo per la sicurezza delle transazioni.'] },
      { heading: '5. Durata di conservazione dei cookie', table: { headers: ['Tipo di cookie', 'Finalità', 'Durata'], rows: [{ type: 'Sessione', purpose: 'Sicurezza e funzionamento', duration: 'Fine sessione' }, { type: 'Preferenze', purpose: 'Lingua e impostazioni', duration: '12 mesi' }, { type: 'Stripe', purpose: 'Pagamento sicuro', duration: 'Variabile (definito da Stripe)' }] } },
      { heading: '6. Gestire i tuoi cookie', paragraphs: ['Puoi configurare il tuo browser per rifiutare o eliminare i cookie:'], bullets: ['Google Chrome: Impostazioni > Privacy e sicurezza > Cookie', 'Mozilla Firefox: Opzioni > Privacy e sicurezza', 'Safari: Preferenze > Privacy', 'Microsoft Edge: Impostazioni > Cookie e autorizzazioni sito'], footer: 'La disabilitazione dei cookie tecnici potrebbe influire sul corretto funzionamento del sito.' },
      { heading: '7. Contatto', paragraphs: ['Per qualsiasi domanda: contact@mypassnow.com'] },
    ],
  },
  de: {
    title: 'Cookie-Richtlinie',
    updated: 'Letzte Aktualisierung: März 2025',
    sections: [
      { heading: '1. Was ist ein Cookie?', paragraphs: ['Ein Cookie ist eine kleine Textdatei, die bei Ihrem Besuch auf unserer Website auf Ihrem Gerät abgelegt wird.'] },
      { heading: '2. Nur technische Cookies', paragraphs: ['MyPassNow verwendet ausschließlich technische und funktionale Cookies.', 'Sie ermöglichen insbesondere:'], bullets: ['Speichern Ihrer Sprach- und Navigationspräferenzen', 'Sicherung Ihrer Sitzung beim Ausfüllen von Formularen', 'Vorübergehende Speicherung Ihrer Antragsdaten'] },
      { heading: '3. Keine Werbe-Cookies von Drittanbietern', paragraphs: ['MyPassNow verwendet keine Werbe-, Tracking- oder Verhaltensanalyse-Cookies von Drittanbietern.'] },
      { heading: '4. Stripe-Cookies (sicheres Bezahlen)', paragraphs: ['Während des Zahlungsprozesses kann Stripe Cookies auf Ihrem Gerät ablegen, die für die sichere Zahlungsabwicklung erforderlich sind.'] },
      { heading: '5. Cookie-Aufbewahrungsdauer', table: { headers: ['Cookie-Typ', 'Zweck', 'Dauer'], rows: [{ type: 'Sitzung', purpose: 'Sicherheit und Funktionalität', duration: 'Sitzungsende' }, { type: 'Einstellungen', purpose: 'Sprache und Einstellungen', duration: '12 Monate' }, { type: 'Stripe', purpose: 'Sicheres Bezahlen', duration: 'Variabel (von Stripe festgelegt)' }] } },
      { heading: '6. Cookies verwalten', paragraphs: ['Sie können Ihren Browser konfigurieren, um Cookies abzulehnen oder zu löschen:'], bullets: ['Google Chrome: Einstellungen > Datenschutz und Sicherheit > Cookies', 'Mozilla Firefox: Einstellungen > Datenschutz & Sicherheit', 'Safari: Einstellungen > Datenschutz', 'Microsoft Edge: Einstellungen > Cookies und Websiteberechtigungen'], footer: 'Das Deaktivieren technischer Cookies kann die Funktion der Website beeinträchtigen.' },
      { heading: '7. Kontakt', paragraphs: ['Für Fragen: contact@mypassnow.com'] },
    ],
  },
  pt: {
    title: 'Política de Cookies',
    updated: 'Última atualização: março de 2025',
    sections: [
      { heading: '1. O que é um cookie?', paragraphs: ['Um cookie é um pequeno ficheiro de texto depositado no seu dispositivo quando visita o nosso site.'] },
      { heading: '2. Apenas cookies técnicos', paragraphs: ['MyPassNow utiliza exclusivamente cookies técnicos e funcionais.', 'Permitem nomeadamente:'], bullets: ['Memorizar as suas preferências de idioma e navegação', 'Proteger a sua sessão durante o preenchimento de formulários', 'Guardar temporariamente os dados do seu processo'] },
      { heading: '3. Ausência de cookies publicitários de terceiros', paragraphs: ['MyPassNow não utiliza qualquer cookie publicitário, de rastreamento ou de análise comportamental de terceiros.'] },
      { heading: '4. Cookies da Stripe (pagamento seguro)', paragraphs: ['Durante o processo de pagamento, a Stripe pode depositar cookies no seu dispositivo para processar transações financeiras de forma segura.'] },
      { heading: '5. Duração de conservação dos cookies', table: { headers: ['Tipo de cookie', 'Finalidade', 'Duração'], rows: [{ type: 'Sessão', purpose: 'Segurança e funcionamento', duration: 'Fim de sessão' }, { type: 'Preferências', purpose: 'Idioma e definições', duration: '12 meses' }, { type: 'Stripe', purpose: 'Pagamento seguro', duration: 'Variável (definido pela Stripe)' }] } },
      { heading: '6. Gerir os seus cookies', paragraphs: ['Pode configurar o seu browser para recusar ou eliminar os cookies:'], bullets: ['Google Chrome: Definições > Privacidade e segurança > Cookies', 'Mozilla Firefox: Opções > Privacidade e segurança', 'Safari: Preferências > Privacidade', 'Microsoft Edge: Definições > Cookies e permissões do site'], footer: 'A desativação dos cookies técnicos pode afetar o correto funcionamento do site.' },
      { heading: '7. Contacto', paragraphs: ['Para qualquer questão: contact@mypassnow.com'] },
    ],
  },
};

export function CookiesPage() {
  const { language } = useLanguage();
  const c = cookieContent[language] || cookieContent.en;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gradient-to-b from-primary-light/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-dark mb-2">
            {c.title}
          </h1>
          <p className="text-text-medium mb-8">{c.updated}</p>

          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-10 text-text-medium leading-relaxed">
            {c.sections.map((section, i) => (
              <div key={i}>
                <h2 className="font-heading text-2xl font-semibold text-text-dark mb-4">{section.heading}</h2>
                {section.paragraphs?.map((p, j) => (
                  <p key={j} className="mb-3">{p}</p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 mb-3">
                    {section.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-gray-50">
                          {section.table.headers.map((h, j) => (
                            <th key={j} className="text-left py-3 px-4 font-semibold text-text-dark border border-gray-200">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, j) => (
                          <tr key={j} className={j % 2 === 1 ? 'bg-gray-50' : ''}>
                            <td className="py-3 px-4 border border-gray-200">{row.type}</td>
                            <td className="py-3 px-4 border border-gray-200">{row.purpose}</td>
                            <td className="py-3 px-4 border border-gray-200">{row.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.footer && (
                  <p className="mt-3 text-sm text-text-medium">{section.footer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
