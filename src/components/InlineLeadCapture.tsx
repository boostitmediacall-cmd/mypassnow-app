import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Input } from './ui';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';

const PRODUCT_LABELS: Record<string, string> = {
  esta: 'ESTA USA',
  'eta-uk': 'ETA UK',
  'ave-canada': 'AVE Canada',
  evisitor: 'eVisitor Australie',
  nzeta: 'NZeTA Nouvelle-Zélande',
  'sri-lanka': 'ETA Sri Lanka',
};

interface Props {
  productCode: string;
}

function generateLeadId(): string {
  try {
    const existing: any[] = JSON.parse(localStorage.getItem('leads') || '[]');
    const seq = String(existing.length + 1).padStart(4, '0');
    return `LEAD-${new Date().getFullYear()}-${seq}`;
  } catch {
    return `LEAD-${new Date().getFullYear()}-0001`;
  }
}

function saveLeadToLocalStorage(lead: Record<string, any>) {
  const existing: any[] = JSON.parse(localStorage.getItem('leads') || '[]');
  existing.unshift(lead);
  localStorage.setItem('leads', JSON.stringify(existing));
}

export function InlineLeadCapture({ productCode }: Props) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const productLabel = PRODUCT_LABELS[productCode] || productCode.toUpperCase();

  const [data, setData] = useState({ firstName: '', lastName: '', email: '', phone: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const update = (field: string, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {};
    if (!data.firstName.trim()) newErrors.firstName = t('leadForm.required');
    if (!data.lastName.trim()) newErrors.lastName = t('leadForm.required');
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = t('leadForm.invalidEmail');
    if (!data.phone.trim()) newErrors.phone = t('leadForm.required');

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    const leadId = generateLeadId();
    const now = new Date().toISOString();

    const lead = {
      id: leadId,
      lead_id: leadId,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      product: productLabel,
      date: now,
      status: 'Abandonné',
    };

    saveLeadToLocalStorage(lead);

    supabase.from('pre_leads').insert({
      lead_id: leadId,
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone: data.phone,
      product: productLabel,
      status: 'Abandonné',
    }).then(({ error }) => {
      if (error) console.error('Pre-lead insert error:', error);
    });

    navigate(`/apply/${productCode}`, {
      state: {
        prefill: { firstName: data.firstName, lastName: data.lastName, email: data.email, phone: data.phone },
        leadId,
      },
    });
  };

  return (
    <div
      className="bg-white mb-8 overflow-hidden"
      style={{
        borderRadius: '16px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        borderLeft: '4px solid #1A7F5A',
      }}
    >
      <div className="px-5 sm:px-8 py-6 sm:py-7">
        <h2 className="font-heading text-xl font-bold text-gray-900 mb-5">
          {t('leadForm.title')}
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <Input
              label={t('leadForm.firstName')}
              value={data.firstName}
              onChange={e => update('firstName', e.target.value)}
              required
            />
            {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
          </div>
          <div>
            <Input
              label={t('leadForm.lastName')}
              value={data.lastName}
              onChange={e => update('lastName', e.target.value)}
              required
            />
            {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
          </div>
          <div>
            <Input
              label={t('leadForm.email')}
              type="email"
              value={data.email}
              onChange={e => update('email', e.target.value)}
              required
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <Input
              label={t('leadForm.phone')}
              type="tel"
              value={data.phone}
              onChange={e => update('phone', e.target.value)}
              required
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full min-h-[48px] py-3.5 rounded-xl font-bold text-white text-base transition-opacity hover:opacity-90 disabled:opacity-70 mb-3"
          style={{ backgroundColor: '#F5A623' }}
        >
          {loading ? t('leadForm.loading') : t('leadForm.submitButton')}
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
          <Lock className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{t('leadForm.security')}</span>
        </div>
      </div>
    </div>
  );
}
