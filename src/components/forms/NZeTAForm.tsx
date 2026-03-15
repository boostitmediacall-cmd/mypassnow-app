import { useState } from 'react';
import { User, Shield, CreditCard, CheckCircle2 } from 'lucide-react';
import { Button, Input, Select } from '../ui';
import { useLanguage } from '../../context/LanguageContext';

interface NZeTAFormData {
  lastName: string;
  firstName: string;
  dateOfBirth: string;
  nationality: string;
  passportNumber: string;
  passportIssuingCountry: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  email: string;
  emailConfirm: string;
  phone: string;
  applicantPhoto: File | null;
  passportPhoto: File | null;
  travelPurpose: string;
  arrivalDate: string;
  stayDuration: string;
  countryOfResidence: string;
  convicted: 'Non' | 'Oui';
  visaRefused: 'Non' | 'Oui';
  healthIssues: 'Non' | 'Oui';
  confirmAccurate: boolean;
  acceptTerms: boolean;
}

interface Prefill { firstName?: string; lastName?: string; email?: string; phone?: string; }

export function NZeTAForm({ onComplete, prefill }: { onComplete: (data: NZeTAFormData) => void; prefill?: Prefill }) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<NZeTAFormData>({
    lastName: prefill?.lastName || '',
    firstName: prefill?.firstName || '',
    dateOfBirth: '',
    nationality: '',
    passportNumber: '',
    passportIssuingCountry: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    email: prefill?.email || '',
    emailConfirm: prefill?.email || '',
    phone: prefill?.phone || '',
    applicantPhoto: null,
    passportPhoto: null,
    travelPurpose: '',
    arrivalDate: '',
    stayDuration: '',
    countryOfResidence: '',
    convicted: 'Non',
    visaRefused: 'Non',
    healthIssues: 'Non',
    confirmAccurate: false,
    acceptTerms: false,
  });

  const totalSteps = 3;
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
  ];

  const updateField = (field: keyof NZeTAFormData, value: any) => setFormData({ ...formData, [field]: value });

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
              {t('form.nzeta.title')}
            </h1>
            <p className="text-gray-500 leading-relaxed">{t('form.nzeta.description')}</p>
          </div>
          <div className="flex gap-3 sm:justify-end">
            {[
              { value: t('form.nzeta.stat1Value'), label: t('form.nzeta.stat1Label') },
              { value: t('form.nzeta.stat2Value'), label: t('form.nzeta.stat2Label') },
              { value: t('form.nzeta.stat3Value'), label: t('form.nzeta.stat3Label') },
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
              <h2 className="text-2xl font-heading font-bold">{t('form.passportAndTraveler')}</h2>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-800">{t('form.passportMustMatch')}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.lastName')} value={formData.lastName} onChange={(e) => updateField('lastName', e.target.value)} required />
              <Input label={t('form.firstName')} value={formData.firstName} onChange={(e) => updateField('firstName', e.target.value)} required />
            </div>

            <Input label={t('form.dateOfBirth')} type="date" value={formData.dateOfBirth} onChange={(e) => updateField('dateOfBirth', e.target.value)} required />
            <Select label={t('form.nationality')} options={countries} value={formData.nationality} onChange={(e) => updateField('nationality', e.target.value)} required />
            <Input label={t('form.passportNumber')} value={formData.passportNumber} onChange={(e) => updateField('passportNumber', e.target.value)} required />

            <Select label={t('form.passportIssuingCountry')} options={countries} value={formData.passportIssuingCountry} onChange={(e) => updateField('passportIssuingCountry', e.target.value)} required />

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.passportIssueDate')} type="date" value={formData.passportIssueDate} onChange={(e) => updateField('passportIssueDate', e.target.value)} required />
              <Input label={t('form.passportExpiryDate')} type="date" value={formData.passportExpiryDate} onChange={(e) => updateField('passportExpiryDate', e.target.value)} required />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.email')} type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} required />
              <Input label={t('form.emailConfirm')} type="email" value={formData.emailConfirm} onChange={(e) => updateField('emailConfirm', e.target.value)} required />
            </div>

            <Input label={t('form.phone')} type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)} required />

            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-gray-700">{t('form.applicantPhoto')}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => updateField('applicantPhoto', e.target.files?.[0] || null)}
                  className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-dark"
                  required
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-gray-700">{t('form.passportScanPhoto')}</span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => updateField('passportPhoto', e.target.files?.[0] || null)}
                  className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-dark"
                  required
                />
              </label>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full" style={{ backgroundColor: '#E8F5F0' }}>
                <Shield className="w-6 h-6" style={{ color: '#1A7F5A' }} />
              </div>
              <h2 className="text-2xl font-heading font-bold">{t('form.travelInfo')}</h2>
            </div>

            <Input
              label={t('form.travelPurpose')}
              value={formData.travelPurpose}
              onChange={(e) => updateField('travelPurpose', e.target.value)}
              placeholder={t('form.travelPurposePlaceholder')}
              required
            />

            <Input label={t('form.arrivalDateNZ')} type="date" value={formData.arrivalDate} onChange={(e) => updateField('arrivalDate', e.target.value)} required />
            <Input label={t('form.stayDurationEstimate')} value={formData.stayDuration} onChange={(e) => updateField('stayDuration', e.target.value)} placeholder={t('form.stayDurationPlaceholder')} required />

            <Select label={t('form.countryOfResidence')} options={countries} value={formData.countryOfResidence} onChange={(e) => updateField('countryOfResidence', e.target.value)} required />

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-800">{t('form.honestlyAnswerSimple')}</p>
            </div>

            {[
              { field: 'convicted' as keyof NZeTAFormData, question: t('form.convicted') },
              { field: 'visaRefused' as keyof NZeTAFormData, question: t('form.visaRefusedNZ') },
              { field: 'healthIssues' as keyof NZeTAFormData, question: t('form.healthIssues') },
            ].map((item) => (
              <div key={item.field} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <p className="flex-1 font-medium">{item.question}</p>
                <div className="flex gap-6 ml-4">
                  {['Non', 'Oui'].map((val) => (
                    <label key={val} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name={item.field}
                        value={val}
                        checked={formData[item.field] === val}
                        onChange={(e) => updateField(item.field, e.target.value as 'Non' | 'Oui')}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="font-medium">{val === 'Non' ? t('form.no') : t('form.yes')}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {currentStep === 3 && (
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
                  <span className="font-medium">{t('form.travelPurposeLabel')}</span>
                  <span>{formData.travelPurpose}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium">{t('form.arrivalDateLabel')}</span>
                  <span>{formData.arrivalDate}</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4 text-green-900">{t('form.serviceIncludedColon')}</h3>
              <ul className="space-y-2">
                {[t('form.serviceItem1'), t('form.serviceItem2'), t('form.serviceItem3'), t('form.serviceItem4')].map((item) => (
                  <li key={item} className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span className="text-sm text-green-900">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg p-6" style={{ backgroundColor: '#FFF3E0' }}>
              <h3 className="font-semibold text-lg mb-4">{t('form.paymentDetails')}</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-base">
                  <span>{t('form.serviceFee')}</span>
                  <span className="font-medium">39€</span>
                </div>
                <div className="flex justify-between text-base">
                  <span>{t('form.officialFeeNZ')}</span>
                  <span className="font-medium">23€</span>
                </div>
                <div className="border-t-2 pt-3 flex justify-between items-center" style={{ borderColor: '#F5A623' }}>
                  <span className="font-bold text-xl">{t('form.total')}</span>
                  <span className="font-bold text-3xl" style={{ color: '#1A7F5A' }}>62€</span>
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
