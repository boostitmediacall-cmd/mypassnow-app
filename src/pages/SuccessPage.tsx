import { useEffect, useState } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';

interface LatestApp {
  dossierNumber: string;
  productLabel: string;
  firstName: string;
  email: string;
}

function getLatestApplication(): LatestApp | null {
  try {
    const apps: any[] = JSON.parse(localStorage.getItem('applications') || '[]');
    if (apps.length === 0) return null;
    const app = apps[0];
    return {
      dossierNumber: app.dossier_number || app.id || '—',
      productLabel: app.product_code || '—',
      firstName: app.first_name || '',
      email: app.email || '',
    };
  } catch {
    return null;
  }
}

function markLatestApplicationPaid() {
  try {
    const apps: any[] = JSON.parse(localStorage.getItem('applications') || '[]');
    if (apps.length === 0) return;

    const newStatus = 'Payé — En cours de traitement';
    apps[0].status = newStatus;
    localStorage.setItem('applications', JSON.stringify(apps));

    const id = apps[0].dossier_number || apps[0].id;
    if (id) {
      supabase.from('leads').update({ status: newStatus })
        .eq('dossier_number', id)
        .then(({ error }) => { if (error) console.error('Status update error:', error); });
    }
  } catch (e) {
    console.error('Could not mark application as paid:', e);
  }
}

export function SuccessPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [app, setApp] = useState<LatestApp | null>(null);

  useEffect(() => {
    const latest = getLatestApplication();
    setApp(latest);
    markLatestApplicationPaid();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-20 px-4 bg-gray-50">
        <div className="max-w-lg w-full">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-8 py-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-primary-light flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-primary" strokeWidth={1.8} />
              </div>
            </div>

            <h1 className="font-heading text-3xl font-bold text-text-dark mb-3">
              {t('success.title')}
            </h1>

            {app && (
              <div className="my-6 bg-gray-50 rounded-xl border border-gray-100 px-5 py-4 text-left space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">N° dossier</span>
                  <span className="font-mono font-semibold text-gray-800">{app.dossierNumber}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Produit</span>
                  <span className="font-semibold text-gray-800">{app.productLabel}</span>
                </div>
                {app.email && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Confirmation envoyée à</span>
                    <span className="font-medium text-gray-700">{app.email}</span>
                  </div>
                )}
              </div>
            )}

            <p className="text-text-grey leading-relaxed mb-3">
              {t('success.team')}
            </p>
            <p className="text-text-grey leading-relaxed mb-8">
              {t('success.email')}
            </p>

            <div className="flex items-center justify-center gap-3 bg-primary-light rounded-xl px-5 py-4 mb-8">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse flex-shrink-0" />
              <p className="text-sm font-medium text-primary">
                {t('success.status')}
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/')}
            >
              {t('success.home')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
