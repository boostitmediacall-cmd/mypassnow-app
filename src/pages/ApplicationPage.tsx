import { useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ESTAForm } from '../components/forms/ESTAForm';
import { ETAUKForm } from '../components/forms/ETAUKForm';
import { AVECanadaForm } from '../components/forms/AVECanadaForm';
import { eVisitorAustraliaForm as EVisitorAustraliaForm } from '../components/forms/eVisitorAustraliaForm';
import { NZeTAForm } from '../components/forms/NZeTAForm';
import { SriLankaETAForm } from '../components/forms/SriLankaETAForm';
import { Footer } from '../components/Footer';
import { supabase } from '../lib/supabase';
import { callCheckout } from '../lib/stripe';
import { getProductByCode, getProductLabel } from '../lib/products';

interface LeadInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  leadId: string;
}

function generateDossierNumber(): string {
  const existing: any[] = JSON.parse(localStorage.getItem('applications') || '[]');
  const seq = String(existing.length + 1).padStart(4, '0');
  return `MPN-${new Date().getFullYear()}-${seq}`;
}

function saveToLocalStorage(entry: Record<string, any>) {
  const existing: any[] = JSON.parse(localStorage.getItem('applications') || '[]');
  existing.unshift(entry);
  localStorage.setItem('applications', JSON.stringify(existing));
}

function updateLeadStatus(leadId: string, status: string) {
  try {
    const existing: any[] = JSON.parse(localStorage.getItem('leads') || '[]');
    const updated = existing.map(l => l.id === leadId ? { ...l, status } : l);
    localStorage.setItem('leads', JSON.stringify(updated));
    supabase.from('pre_leads').update({ status }).eq('lead_id', leadId).then(() => {});
  } catch (e) {
    console.error('Could not update lead status:', e);
  }
}

export function ApplicationPage() {
  const { productCode: urlProductCode } = useParams<{ productCode: string }>();
  const location = useLocation();
  const navState = location.state as { prefill?: { firstName: string; lastName: string; email: string; phone: string }; leadId?: string } | null;

  const [loading, setLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [checkoutDebug, setCheckoutDebug] = useState<{ status: number; body: string } | null>(null);
  const [leadInfo, setLeadInfo] = useState<LeadInfo | null>(
    navState?.prefill && navState?.leadId
      ? { ...navState.prefill, leadId: navState.leadId }
      : null
  );

  let productCode = urlProductCode;
  if (window.location.pathname === '/australia') {
    productCode = 'evisitor';
  } else if (window.location.pathname === '/new-zealand') {
    productCode = 'nzeta';
  }

  const currentProduct = productCode || 'esta';
  const productLabel = getProductLabel(currentProduct);
  const productDef = getProductByCode(currentProduct === 'australia' ? 'evisitor' : currentProduct === 'new-zealand' ? 'nzeta' : currentProduct);

  const handleFormComplete = async (formData: any) => {
    setLoading(true);
    setCheckoutError(null);
    setCheckoutDebug(null);

    const dossierNumber = generateDossierNumber();
    const now = new Date().toISOString();

    const entry = {
      id: dossierNumber,
      dossier_number: dossierNumber,
      first_name: formData.firstName || leadInfo?.firstName || '',
      last_name: formData.lastName || leadInfo?.lastName || '',
      email: formData.email || leadInfo?.email || '',
      phone: formData.phone || leadInfo?.phone || '',
      product_code: productLabel,
      status: 'En attente de paiement',
      passport_photo_url: formData.passportPhotoUrl || null,
      selfie_photo_url: formData.selfiePhotoUrl || null,
      form_data: formData,
      created_at: now,
    };

    saveToLocalStorage(entry);

    if (leadInfo?.leadId) {
      updateLeadStatus(leadInfo.leadId, 'Complété');
    }

    supabase.from('leads').insert({
      dossier_number: dossierNumber,
      first_name: entry.first_name,
      last_name: entry.last_name,
      email: entry.email,
      phone: entry.phone,
      product_code: productLabel,
      status: 'En attente de paiement',
      passport_photo_url: formData.passportPhotoUrl || null,
      selfie_photo_url: formData.selfiePhotoUrl || null,
      form_data: formData,
    }).then(({ error }) => {
      if (error) console.error('Lead insert error:', error);
    });

    const priceId = productDef?.stripePriceId;
    if (!priceId) {
      setCheckoutError(`Aucun Price ID Stripe configuré pour ce produit (${productLabel}). Veuillez contacter le support.`);
      setLoading(false);
      return;
    }

    try {
      const result = await callCheckout(priceId);
      setCheckoutDebug({ status: result.rawStatus, body: result.rawBody });
      if (result.url && !result.error) {
        window.location.href = result.url;
      } else {
        setCheckoutError(result.error || `HTTP ${result.rawStatus}: ${result.rawBody}`);
        setLoading(false);
      }
    } catch (err) {
      console.error('Checkout error:', err);
      setCheckoutError(err instanceof Error ? err.message : 'Une erreur est survenue lors de la redirection vers le paiement.');
      setLoading(false);
    }
  };

  const prefill = leadInfo
    ? { firstName: leadInfo.firstName, lastName: leadInfo.lastName, email: leadInfo.email, phone: leadInfo.phone }
    : undefined;

  const renderForm = () => {
    switch (currentProduct) {
      case 'esta':
        return <ESTAForm onComplete={handleFormComplete} prefill={prefill} />;
      case 'eta-uk':
        return <ETAUKForm onComplete={handleFormComplete} prefill={prefill} />;
      case 'ave-canada':
        return <AVECanadaForm onComplete={handleFormComplete} prefill={prefill} />;
      case 'evisitor':
      case 'australia':
        return <EVisitorAustraliaForm onComplete={handleFormComplete} prefill={prefill} />;
      case 'nzeta':
      case 'new-zealand':
        return <NZeTAForm onComplete={handleFormComplete} prefill={prefill} />;
      case 'sri-lanka':
        return <SriLankaETAForm onComplete={handleFormComplete} prefill={prefill} />;
      default:
        return <ESTAForm onComplete={handleFormComplete} prefill={prefill} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <DisclaimerBanner />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {checkoutError && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-xl px-5 py-4 flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-xs font-bold mt-0.5">!</div>
              <div>
                <p className="font-semibold text-red-800 text-sm mb-1">Erreur de paiement</p>
                <p className="text-red-700 text-sm">{checkoutError}</p>
              </div>
            </div>
          )}
          {checkoutDebug && (
            <div className="mb-6 bg-gray-900 text-green-400 rounded-xl px-5 py-4 font-mono text-xs overflow-x-auto">
              <p className="text-gray-400 mb-1">Edge function response — HTTP {checkoutDebug.status}</p>
              <pre className="whitespace-pre-wrap break-all">{checkoutDebug.body}</pre>
            </div>
          )}
          {renderForm()}
          {loading && (
            <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center rounded-xl z-50">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-primary font-semibold text-lg">Redirection vers le paiement...</p>
            </div>
          )}
        </div>
      </section>

      <DisclaimerBanner />
      <Footer />
    </div>
  );
}
