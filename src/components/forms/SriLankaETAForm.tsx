import { useState } from 'react';
import { User, CreditCard, CheckCircle2 } from 'lucide-react';
import { Button, Input, Select } from '../ui';
import { useLanguage } from '../../context/LanguageContext';

interface SriLankaETAFormData {
  lastName: string;
  firstName: string;
  dateOfBirth: string;
  nationality: string;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  email: string;
  emailConfirm: string;
  phone: string;
  travelPurpose: 'Tourism' | 'Business' | 'Transit';
  arrivalDate: string;
  departureDate: string;
  hotelAddress: string;
  visaRefused: 'yes' | 'no';
  convicted: 'yes' | 'no';
  confirmAccurate: boolean;
  acceptTerms: boolean;
}

interface Prefill { firstName?: string; lastName?: string; email?: string; phone?: string; }

export function SriLankaETAForm({ onComplete, prefill }: { onComplete: (data: SriLankaETAFormData) => void; prefill?: Prefill }) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<SriLankaETAFormData>({
    lastName: prefill?.lastName || '',
    firstName: prefill?.firstName || '',
    dateOfBirth: '',
    nationality: '',
    passportNumber: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    email: prefill?.email || '',
    emailConfirm: prefill?.email || '',
    phone: prefill?.phone || '',
    travelPurpose: 'Tourism',
    arrivalDate: '',
    departureDate: '',
    hotelAddress: '',
    visaRefused: 'no',
    convicted: 'no',
    confirmAccurate: false,
    acceptTerms: false,
  });

  const totalSteps = 2;
  const progress = (currentStep / totalSteps) * 100;

  const countries = [
    { value: '', label: t('form.selectCountry') },
    { value: 'FR', label: 'France' },
    { value: 'ES', label: 'Espagne' },
    { value: 'IT', label: 'Italie' },
    { value: 'DE', label: 'Allemagne' },
    { value: 'PT', label: 'Portugal' },
    { value: 'BE', label: 'Belgique' },
    { value: 'NL', label: 'Pays-Bas' },
    { value: 'GB', label: 'Royaume-Uni' },
    { value: 'US', label: 'États-Unis' },
    { value: 'CA', label: 'Canada' },
    { value: 'AU', label: 'Australie' },
    { value: 'JP', label: 'Japon' },
    { value: 'SG', label: 'Singapour' },
    { value: 'IN', label: 'Inde' },
    { value: 'CN', label: 'Chine' },
  ];

  const updateField = (field: keyof SriLankaETAFormData, value: any) => setFormData({ ...formData, [field]: value });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div
        className="bg-white mb-8 overflow-hidden"
        style={{ borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', borderLeft: '4px solid #1A7F5A' }}
      >
        <div className="p-8 grid sm:grid-cols-2 gap-8 items-start">
          <div>
            <span
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full mb-4"
              style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}
            >
              ⚡ {t('form.priorityProcessing')}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
              {t('form.sriLanka.title')}
            </h1>
            <p className="text-gray-500 leading-relaxed">{t('form.sriLanka.description')}</p>
          </div>
          <div className="flex gap-3 sm:justify-end">
            {[
              { value: t('form.sriLanka.stat1Value'), label: t('form.sriLanka.stat1Label') },
              { value: t('form.sriLanka.stat2Value'), label: t('form.sriLanka.stat2Label') },
              { value: t('form.sriLanka.stat3Value'), label: t('form.sriLanka.stat3Label') },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex-1 flex flex-col items-center justify-center px-3 py-4 rounded-xl text-center"
                style={{ backgroundColor: '#E8F5F0' }}
              >
                <span className="font-bold leading-none mb-1" style={{ fontSize: '24px', color: '#1A7F5A' }}>
                  {stat.value}
                </span>
                <span className="text-xs text-gray-500 font-medium leading-tight">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-3">
          {[t('form.feature1'), t('form.feature2'), t('form.feature3')].map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-700 font-medium"
            >
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: '#1A7F5A' }} />
              {feature}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">{t('form.step')} {currentStep} {t('form.of')} {totalSteps}</span>
          <span className="text-sm font-medium" style={{ color: '#1A7F5A' }}>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%`, backgroundColor: '#1A7F5A' }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full" style={{ backgroundColor: '#E8F5F0' }}>
                <User className="w-6 h-6" style={{ color: '#1A7F5A' }} />
              </div>
              <h2 className="text-2xl font-heading font-bold">{t('form.personalAndTravel')}</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.lastName')} value={formData.lastName} onChange={(e) => updateField('lastName', e.target.value)} required />
              <Input label={t('form.firstName')} value={formData.firstName} onChange={(e) => updateField('firstName', e.target.value)} required />
            </div>

            <Input label={t('form.dateOfBirth')} type="date" value={formData.dateOfBirth} onChange={(e) => updateField('dateOfBirth', e.target.value)} required />
            <Select label={t('form.nationality')} options={countries} value={formData.nationality} onChange={(e) => updateField('nationality', e.target.value)} required />
            <Input label={t('form.passportNumber')} value={formData.passportNumber} onChange={(e) => updateField('passportNumber', e.target.value)} required />

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.passportIssueDate')} type="date" value={formData.passportIssueDate} onChange={(e) => updateField('passportIssueDate', e.target.value)} required />
              <Input label={t('form.passportExpiryDate')} type="date" value={formData.passportExpiryDate} onChange={(e) => updateField('passportExpiryDate', e.target.value)} required />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.email')} type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} required />
              <Input label={t('form.emailConfirm')} type="email" value={formData.emailConfirm} onChange={(e) => updateField('emailConfirm', e.target.value)} required />
            </div>

            <Input label={t('form.phone')} type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)} required />

            <Select
              label={t('form.travelPurpose')}
              options={[
                { value: 'Tourism', label: t('form.tourism') },
                { value: 'Business', label: t('form.business') },
                { value: 'Transit', label: t('form.transit') },
              ]}
              value={formData.travelPurpose}
              onChange={(e) => updateField('travelPurpose', e.target.value as 'Tourism' | 'Business' | 'Transit')}
              required
            />

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.arrivalDate')} type="date" value={formData.arrivalDate} onChange={(e) => updateField('arrivalDate', e.target.value)} required />
              <Input label={t('form.departureDate')} type="date" value={formData.departureDate} onChange={(e) => updateField('departureDate', e.target.value)} required />
            </div>

            <Input
              label={t('form.hotelAddress')}
              value={formData.hotelAddress}
              onChange={(e) => updateField('hotelAddress', e.target.value)}
              placeholder={t('form.hotelAddressPlaceholder')}
              required
            />

            <div className="space-y-4 mt-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <p className="flex-1 font-medium">{t('form.visaRefusedSriLanka')}</p>
                <div className="flex gap-6 ml-4">
                  {['no', 'yes'].map((val) => (
                    <label key={val} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="visaRefused"
                        value={val}
                        checked={formData.visaRefused === val}
                        onChange={(e) => updateField('visaRefused', e.target.value as 'yes' | 'no')}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="font-medium">{val === 'no' ? t('form.no') : t('form.yes')}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <p className="flex-1 font-medium">{t('form.convicted')}</p>
                <div className="flex gap-6 ml-4">
                  {['no', 'yes'].map((val) => (
                    <label key={val} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="convicted"
                        value={val}
                        checked={formData.convicted === val}
                        onChange={(e) => updateField('convicted', e.target.value as 'yes' | 'no')}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="font-medium">{val === 'no' ? t('form.no') : t('form.yes')}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full" style={{ backgroundColor: '#FFF3E0' }}>
                <CreditCard className="w-6 h-6" style={{ color: '#F5A623' }} />
              </div>
              <h2 className="text-2xl font-heading font-bold">{t('form.summaryAndPayment')}</h2>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">{t('form.summaryAndPayment')}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">{t('form.fullName')}</span>
                  <span>{formData.firstName} {formData.lastName}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">{t('form.dobLabel')}</span>
                  <span>{formData.dateOfBirth}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">{t('form.passportNo')}</span>
                  <span>{formData.passportNumber}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">{t('form.emailLabel')}</span>
                  <span>{formData.email}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">{t('form.phoneLabel')}</span>
                  <span>{formData.phone}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">{t('form.travelPurposeLabel')}</span>
                  <span>
                    {formData.travelPurpose === 'Tourism' ? t('form.tourism') :
                     formData.travelPurpose === 'Business' ? t('form.business') : t('form.transit')}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">{t('form.arrivalDateLabel')}</span>
                  <span>{formData.arrivalDate}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">{t('form.departureDateLabel')}</span>
                  <span>{formData.departureDate}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium">{t('form.hotelLabel')}</span>
                  <span className="text-right">{formData.hotelAddress}</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg p-6" style={{ backgroundColor: '#FFF3E0' }}>
              <h3 className="font-semibold text-lg mb-4">{t('form.paymentDetails')}</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-base">
                  <span>{t('form.serviceFee')}</span>
                  <span className="font-medium">€25</span>
                </div>
                <div className="flex justify-between text-base">
                  <span>{t('form.officialFeeGovt')}</span>
                  <span className="font-medium">€24</span>
                </div>
                <div className="border-t-2 pt-3 flex justify-between items-center" style={{ borderColor: '#F5A623' }}>
                  <span className="font-bold text-xl">{t('form.total')}</span>
                  <span className="font-bold text-3xl" style={{ color: '#1A7F5A' }}>€49</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-6">
              <label className="flex items-start cursor-pointer">
                <input type="checkbox" checked={formData.confirmAccurate} onChange={(e) => updateField('confirmAccurate', e.target.checked)} className="mt-1 mr-3 cursor-pointer" required />
                <span className="text-sm">{t('form.confirmAccuracy')}</span>
              </label>
              <label className="flex items-start cursor-pointer">
                <input type="checkbox" checked={formData.acceptTerms} onChange={(e) => updateField('acceptTerms', e.target.checked)} className="mt-1 mr-3 cursor-pointer" required />
                <span className="text-sm">{t('form.acceptTerms')}</span>
              </label>
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-8 pt-6 border-t">
          {currentStep > 1 && (
            <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)} className="flex-1">
              {t('form.previous')}
            </Button>
          )}
          {currentStep < totalSteps ? (
            <Button variant="cta" onClick={() => setCurrentStep(currentStep + 1)} className="flex-1" style={{ backgroundColor: '#F5A623' }}>
              {t('form.next')}
            </Button>
          ) : (
            <Button
              variant="cta"
              onClick={() => {
                if (!formData.confirmAccurate || !formData.acceptTerms) {
                  alert(t('form.checkBothBoxes'));
                  return;
                }
                onComplete(formData);
              }}
              className="flex-1"
              style={{ backgroundColor: '#F5A623' }}
            >
              {t('form.payNow')} →
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
