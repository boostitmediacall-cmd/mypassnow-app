import { useState } from 'react';
import { X, Printer, CheckCircle, Mail } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export interface AppEntry {
  id: string;
  dossier_number?: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  product_code: string;
  status: string;
  passport_photo_url?: string | null;
  selfie_photo_url?: string | null;
  form_data?: Record<string, any>;
  created_at: string;
}

const STATUS_OPTIONS = [
  'En attente de paiement',
  'Payé — En cours de traitement',
  'Soumis sur site officiel',
  'Autorisation reçue',
  'Refusé',
];

const STATUS_COLORS: Record<string, string> = {
  'En attente de paiement': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Payé — En cours de traitement': 'bg-blue-100 text-blue-800 border-blue-200',
  'Soumis sur site officiel': 'bg-orange-100 text-orange-800 border-orange-200',
  'Autorisation reçue': 'bg-green-100 text-green-800 border-green-200',
  'Refusé': 'bg-red-100 text-red-800 border-red-200',
};

function yn(v: any): string {
  if (v === true || v === 'yes' || v === 'Oui' || v === 'oui') return 'Oui';
  if (v === false || v === 'no' || v === 'Non' || v === 'non') return 'Non';
  return v ? String(v) : '—';
}

function Row({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex justify-between items-start py-2 border-b border-gray-100 last:border-0 gap-4">
      <span className="text-sm text-gray-500 shrink-0 min-w-[180px]">{label}</span>
      <span className="text-sm font-medium text-gray-900 text-right">{value || '—'}</span>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{title}</span>
        <div className="flex-1 h-px bg-gray-100" />
      </div>
      <div className="rounded-xl bg-gray-50 px-4 py-1">
        {children}
      </div>
    </div>
  );
}

function Photos({ passport, selfie }: { passport?: string | null; selfie?: string | null }) {
  if (!passport && !selfie) return null;
  return (
    <Section title="Documents téléchargés">
      <div className="grid grid-cols-2 gap-4 py-3">
        {passport && (
          <div>
            <p className="text-xs text-gray-500 mb-2">Photo du passeport</p>
            <a href={passport} target="_blank" rel="noopener noreferrer">
              <img src={passport} alt="Passeport" className="w-full h-36 object-cover rounded-lg border border-gray-200 hover:opacity-80 transition-opacity" />
            </a>
          </div>
        )}
        {selfie && (
          <div>
            <p className="text-xs text-gray-500 mb-2">Photo selfie</p>
            <a href={selfie} target="_blank" rel="noopener noreferrer">
              <img src={selfie} alt="Selfie" className="w-full h-36 object-cover rounded-lg border border-gray-200 hover:opacity-80 transition-opacity" />
            </a>
          </div>
        )}
      </div>
    </Section>
  );
}

function ESTAContent({ d, a }: { d: Record<string, any>; a: AppEntry }) {
  return (
    <>
      <Photos passport={a.passport_photo_url} selfie={a.selfie_photo_url} />
      <Section title="Identité">
        <Row label="Nom de famille" value={d.lastName} />
        <Row label="Prénom" value={d.firstName} />
        <Row label="Autres noms" value={d.otherNames} />
        <Row label="Date de naissance" value={d.dateOfBirth} />
        <Row label="Ville de naissance" value={d.cityOfBirth} />
        <Row label="Pays de naissance" value={d.countryOfBirth} />
        <Row label="Nationalité" value={d.nationality} />
      </Section>
      <Section title="Passeport">
        <Row label="Numéro de passeport" value={d.passportNumber} />
        <Row label="Date de délivrance" value={d.passportIssueDate} />
        <Row label="Date d'expiration" value={d.passportExpiryDate} />
        <Row label="Pays de délivrance" value={d.issuingCountry} />
      </Section>
      <Section title="Coordonnées">
        <Row label="Email" value={d.email} />
        <Row label="Téléphone" value={d.phone} />
        <Row label="Adresse (rue)" value={d.street} />
        <Row label="Ville" value={d.city} />
        <Row label="Code postal" value={d.zipCode} />
        <Row label="Pays" value={d.country} />
      </Section>
      <Section title="Famille">
        <Row label="Prénom du père" value={d.fatherFirstName} />
        <Row label="Nom du père" value={d.fatherLastName} />
        <Row label="Prénom de la mère" value={d.motherFirstName} />
        <Row label="Nom de la mère" value={d.motherLastName} />
      </Section>
      {d.socialMedia && Array.isArray(d.socialMedia) && d.socialMedia.some((s: any) => s.platform) && (
        <Section title="Réseaux sociaux (5 dernières années)">
          {d.socialMedia.filter((s: any) => s.platform).map((s: any, i: number) => (
            <Row key={i} label={s.platform} value={s.username} />
          ))}
        </Section>
      )}
      <Section title="Emploi">
        <Row label="Employeur actuel" value={d.employerName} />
        <Row label="Adresse employeur" value={d.employerAddress} />
        <Row label="Poste occupé" value={d.jobTitle} />
      </Section>
      <Section title="Voyage">
        <Row label="Motif du voyage" value={d.travelPurpose} />
        <Row label="Date d'arrivée aux USA" value={d.arrivalDate} />
        <Row label="Adresse de séjour aux USA" value={d.usAddress} />
        <Row label="Contact aux USA (nom)" value={d.usContactName} />
        <Row label="Contact aux USA (tél)" value={d.usContactPhone} />
        <Row label="Transit par un autre pays" value={d.transitCountry ? yn(d.transitCountry) : '—'} />
      </Section>
      <Section title="Contact d'urgence">
        <Row label="Nom" value={d.emergencyName} />
        <Row label="Téléphone" value={d.emergencyPhone} />
        <Row label="Lien de parenté" value={d.emergencyRelationship} />
      </Section>
      <Section title="Questions de sécurité (9)">
        <Row label="Trouble physique ou mental" value={yn(d.physicalDisorder)} />
        <Row label="Consommation de drogues" value={yn(d.drugUse)} />
        <Row label="Arrestation / condamnation" value={yn(d.arrested)} />
        <Row label="Implication terrorisme" value={yn(d.terrorism)} />
        <Row label="Implication espionnage" value={yn(d.espionage)} />
        <Row label="Implication génocide" value={yn(d.genocide)} />
        <Row label="Blanchiment d'argent" value={yn(d.moneyLaundering)} />
        <Row label="Visa USA refusé" value={yn(d.visaRefused)} />
        <Row label="Dépassement durée de séjour" value={yn(d.overstayed)} />
      </Section>
    </>
  );
}

function ETAUKContent({ d, a }: { d: Record<string, any>; a: AppEntry }) {
  return (
    <>
      <Photos passport={a.passport_photo_url} selfie={a.selfie_photo_url} />
      <Section title="Identité">
        <Row label="Nom de famille" value={d.lastName} />
        <Row label="Prénom" value={d.firstName} />
        <Row label="Date de naissance" value={d.dateOfBirth} />
        <Row label="Nationalité" value={d.nationality} />
      </Section>
      <Section title="Passeport">
        <Row label="Numéro de passeport" value={d.passportNumber} />
        <Row label="Date de délivrance" value={d.passportIssueDate} />
        <Row label="Date d'expiration" value={d.passportExpiryDate} />
      </Section>
      <Section title="Coordonnées">
        <Row label="Email" value={d.email} />
        <Row label="Téléphone" value={d.phone} />
      </Section>
      <Section title="Questions de sécurité (5)">
        <Row label="Condamnation pénale" value={yn(d.convicted)} />
        <Row label="Visa UK refusé" value={yn(d.visaRefused)} />
        <Row label="Problèmes médicaux" value={yn(d.medicalConditions)} />
        <Row label="Implication terrorisme" value={yn(d.terrorism)} />
        <Row label="Expulsion" value={yn(d.deported)} />
      </Section>
    </>
  );
}

function AVEContent({ d, a }: { d: Record<string, any>; a: AppEntry }) {
  return (
    <>
      <Photos passport={a.passport_photo_url} />
      <Section title="Identité">
        <Row label="Nom de famille" value={d.lastName} />
        <Row label="Prénom" value={d.firstName} />
        <Row label="Date de naissance" value={d.dateOfBirth} />
        <Row label="Nationalité" value={d.nationality} />
      </Section>
      <Section title="Passeport">
        <Row label="Numéro de passeport" value={d.passportNumber} />
        <Row label="Date de délivrance" value={d.passportIssueDate} />
        <Row label="Date d'expiration" value={d.passportExpiryDate} />
      </Section>
      <Section title="Coordonnées">
        <Row label="Email" value={d.email} />
        <Row label="Téléphone" value={d.phone} />
      </Section>
      <Section title="Voyage & Sécurité">
        <Row label="Motif du voyage" value={d.travelPurpose} />
        <Row label="Visa canadien refusé" value={yn(d.visaRefused)} />
        <Row label="Condamnation pénale" value={yn(d.convicted)} />
        <Row label="Expulsion" value={yn(d.deported)} />
      </Section>
    </>
  );
}

function EVisitorContent({ d, a }: { d: Record<string, any>; a: AppEntry }) {
  return (
    <>
      <Photos passport={a.passport_photo_url} />
      <Section title="Identité">
        <Row label="Nom de famille" value={d.lastName} />
        <Row label="Prénom" value={d.firstName} />
        <Row label="Autres noms" value={d.otherNames} />
        <Row label="Date de naissance" value={d.dateOfBirth} />
        <Row label="Nationalité européenne" value={d.nationality} />
      </Section>
      <Section title="Passeport">
        <Row label="Numéro de passeport" value={d.passportNumber} />
        <Row label="Date de délivrance" value={d.passportIssueDate} />
        <Row label="Date d'expiration" value={d.passportExpiryDate} />
      </Section>
      <Section title="Coordonnées">
        <Row label="Email" value={d.email} />
        <Row label="Téléphone" value={d.phone} />
      </Section>
      <Section title="Voyage">
        <Row label="Motif du voyage" value={d.travelPurpose} />
        <Row label="Date d'arrivée en Australie" value={d.arrivalDate} />
        <Row label="Durée de séjour (jours)" value={d.stayDuration} />
      </Section>
      <Section title="Questions santé & sécurité (6+)">
        <Row label="Tuberculose" value={yn(d.tuberculosis)} />
        <Row label="Problèmes médicaux" value={yn(d.medicalConditions)} />
        <Row label="Condamnation pénale" value={yn(d.convicted)} />
        <Row label="Visa australien refusé" value={yn(d.visaRefused)} />
        <Row label="Expulsion" value={yn(d.deported)} />
        <Row label="Expulsé / renvoyé" value={yn(d.deportedOrRemoved)} />
        <Row label="Implication terrorisme" value={yn(d.terrorism)} />
      </Section>
    </>
  );
}

function NZeTAContent({ d, a }: { d: Record<string, any>; a: AppEntry }) {
  return (
    <>
      <Photos passport={a.passport_photo_url} />
      <Section title="Identité">
        <Row label="Nom de famille" value={d.lastName} />
        <Row label="Prénom" value={d.firstName} />
        <Row label="Date de naissance" value={d.dateOfBirth} />
        <Row label="Nationalité" value={d.nationality} />
        <Row label="Pays de résidence" value={d.countryOfResidence} />
      </Section>
      <Section title="Passeport">
        <Row label="Numéro de passeport" value={d.passportNumber} />
        <Row label="Pays de délivrance" value={d.passportIssuingCountry} />
        <Row label="Date de délivrance" value={d.passportIssueDate} />
        <Row label="Date d'expiration" value={d.passportExpiryDate} />
      </Section>
      <Section title="Coordonnées">
        <Row label="Email" value={d.email} />
        <Row label="Téléphone" value={d.phone} />
      </Section>
      <Section title="Voyage">
        <Row label="Motif du voyage" value={d.travelPurpose} />
        <Row label="Date d'arrivée en Nouvelle-Zélande" value={d.arrivalDate} />
        <Row label="Durée de séjour" value={d.stayDuration} />
      </Section>
      <Section title="Questions de sécurité (6)">
        <Row label="Condamnation pénale" value={yn(d.convicted)} />
        <Row label="Visa NZ refusé" value={yn(d.visaRefused)} />
        <Row label="Problèmes de santé" value={yn(d.healthIssues)} />
      </Section>
    </>
  );
}

function SriLankaContent({ d, a }: { d: Record<string, any>; a: AppEntry }) {
  return (
    <>
      <Photos passport={a.passport_photo_url} />
      <Section title="Identité">
        <Row label="Nom de famille" value={d.lastName} />
        <Row label="Prénom" value={d.firstName} />
        <Row label="Date de naissance" value={d.dateOfBirth} />
        <Row label="Nationalité" value={d.nationality} />
      </Section>
      <Section title="Passeport">
        <Row label="Numéro de passeport" value={d.passportNumber} />
        <Row label="Date de délivrance" value={d.passportIssueDate} />
        <Row label="Date d'expiration" value={d.passportExpiryDate} />
      </Section>
      <Section title="Coordonnées">
        <Row label="Email" value={d.email} />
        <Row label="Téléphone" value={d.phone} />
      </Section>
      <Section title="Voyage">
        <Row label="Motif du voyage" value={d.travelPurpose} />
        <Row label="Date d'arrivée au Sri Lanka" value={d.arrivalDate} />
        <Row label="Date de départ du Sri Lanka" value={d.departureDate} />
        <Row label="Hôtel / Adresse au Sri Lanka" value={d.hotelAddress} />
      </Section>
      <Section title="Questions de sécurité">
        <Row label="Visa Sri Lanka refusé" value={yn(d.visaRefused)} />
        <Row label="Condamnation pénale" value={yn(d.convicted)} />
      </Section>
    </>
  );
}

function renderContent(app: AppEntry) {
  const d = app.form_data || {};
  const p = app.product_code.toLowerCase();
  if (p.includes('esta')) return <ESTAContent d={d} a={app} />;
  if (p.includes('uk') || p.includes('eta uk')) return <ETAUKContent d={d} a={app} />;
  if (p.includes('ave') || p.includes('canada')) return <AVEContent d={d} a={app} />;
  if (p.includes('evisitor') || p.includes('australie') || p.includes('australia')) return <EVisitorContent d={d} a={app} />;
  if (p.includes('nzeta') || p.includes('zélande') || p.includes('zealand')) return <NZeTAContent d={d} a={app} />;
  if (p.includes('sri')) return <SriLankaContent d={d} a={app} />;
  return <ESTAContent d={d} a={app} />;
}

interface DossierModalProps {
  app: AppEntry;
  onClose: () => void;
  onStatusChange: (id: string, status: string) => void;
}

async function sendValidationEmail(app: AppEntry) {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    await fetch(`${supabaseUrl}/functions/v1/send-validation-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session?.access_token || anonKey}`,
        'Apikey': anonKey,
      },
      body: JSON.stringify({
        firstName: app.first_name,
        lastName: app.last_name,
        email: app.email,
        dossierNumber: app.dossier_number || app.id,
        productCode: app.product_code,
      }),
    });
  } catch (_) {}
}

export function DossierModal({ app, onClose, onStatusChange }: DossierModalProps) {
  const [status, setStatus] = useState(app.status);
  const [emailSent, setEmailSent] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  const handleStatus = async (s: string) => {
    setStatus(s);
    onStatusChange(app.id, s);

    if (s === 'Autorisation reçue' && !emailSent) {
      setSendingEmail(true);
      await sendValidationEmail(app);
      setSendingEmail(false);
      setEmailSent(true);
    }
  };

  const dossierNum = app.dossier_number || app.id;
  const statusColor = STATUS_COLORS[status] || 'bg-gray-100 text-gray-700 border-gray-200';
  const date = new Date(app.created_at).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
      <div className="bg-white w-full sm:rounded-2xl sm:max-w-2xl max-h-[95dvh] sm:max-h-[92vh] flex flex-col shadow-2xl">
        <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-xs font-mono font-bold text-gray-400 tracking-wider">{dossierNum}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${statusColor}`}>{status}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-heading font-bold text-gray-900 leading-snug">
                {app.first_name} {app.last_name}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">{app.product_code} · {date}</p>
            </div>
            <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0 print:hidden">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex gap-2 mt-3 print:hidden">
            <select
              value={status}
              onChange={e => handleStatus(e.target.value)}
              className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none min-w-0"
            >
              {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button
              onClick={() => handleStatus('Autorisation reçue')}
              disabled={sendingEmail}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition-colors flex-shrink-0 disabled:opacity-60"
            >
              <CheckCircle className="w-4 h-4" />
              <span className="hidden sm:inline">{sendingEmail ? 'Envoi...' : 'Valider'}</span>
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium bg-gray-50 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Imprimer</span>
            </button>
          </div>
          {emailSent && (
            <div className="flex items-center gap-2 mt-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 print:hidden">
              <Mail className="w-3.5 h-3.5 flex-shrink-0" />
              Email de confirmation envoyé à {app.email}
            </div>
          )}
        </div>

        <div className="overflow-y-auto flex-1 px-5 sm:px-6 py-5">
          {renderContent(app)}
        </div>
      </div>
    </div>
  );
}
