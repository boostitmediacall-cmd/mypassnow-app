import { AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';

export function CancelPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-20 px-4 bg-gray-50">
        <div className="max-w-lg w-full text-center">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-8 py-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center">
                <AlertTriangle className="w-10 h-10 text-orange-400" strokeWidth={1.8} />
              </div>
            </div>

            <h1 className="font-heading text-3xl font-bold text-text-dark mb-3">
              {t('cancel.title')}
            </h1>

            <p className="text-text-grey leading-relaxed mb-2">
              {t('cancel.saved')}
            </p>
            <p className="text-text-grey leading-relaxed mb-8">
              {t('cancel.resume')}
            </p>

            <div className="flex items-center justify-center gap-3 bg-orange-50 rounded-xl px-5 py-4 mb-8">
              <div className="w-2 h-2 rounded-full bg-orange-400 flex-shrink-0" />
              <p className="text-sm font-medium text-orange-600">
                {t('cancel.noCharge')}
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate(-1)}
            >
              {t('cancel.resumeButton')}
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
