import { useState } from 'react';
import { Lock } from 'lucide-react';
import { Input } from '../ui';
import { useLanguage } from '../../context/LanguageContext';

interface LeadData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface Props {
  productLabel: string;
  onComplete: (data: LeadData) => void;
}

export function LeadCaptureStep({ productLabel, onComplete }: Props) {
  const { t } = useLanguage();
  const [data, setData] = useState<LeadData>({ firstName: '', lastName: '', email: '', phone: '' });
  const [errors, setErrors] = useState<Partial<LeadData>>({});

  const update = (field: keyof LeadData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = () => {
    const newErrors: Partial<LeadData> = {};
    if (!data.firstName.trim()) newErrors.firstName = t('leadForm.required');
    if (!data.lastName.trim()) newErrors.lastName = t('leadForm.required');
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = t('leadForm.invalidEmail');
    if (!data.phone.trim()) newErrors.phone = t('leadForm.required');

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onComplete(data);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div
        className="bg-white overflow-hidden"
        style={{ borderRadius: '20px', boxShadow: '0 4px 32px rgba(0,0,0,0.10)' }}
      >
        <div className="px-8 pt-10 pb-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-5"
            style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}>
            {productLabel}
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {t('leadForm.beforeStart')}
          </h2>
          <p className="text-gray-500 mb-8">
            {t('leadForm.enterDetails')}
          </p>
        </div>

        <div className="px-8 pb-8">
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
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
            className="w-full py-4 rounded-xl font-bold text-white text-lg transition-opacity hover:opacity-90 mb-4"
            style={{ backgroundColor: '#F5A623' }}
          >
            {t('leadForm.submitButton')}
          </button>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <Lock className="w-4 h-4 flex-shrink-0" />
            <span>{t('leadForm.securityLong')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
