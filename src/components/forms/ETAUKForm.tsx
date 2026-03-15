import { useState } from 'react';
import { User, Shield, CreditCard, CheckCircle2 } from 'lucide-react';
import { Button, Input, Select } from '../ui';
import { FileUpload } from '../FileUpload';
import { supabase } from '../../lib/supabase';
import { useLanguage } from '../../context/LanguageContext';

interface ETAUKFormData {
  passportPhoto: File | null;
  passportPhotoUrl: string;
  selfiePhoto: File | null;
  selfiePhotoUrl: string;
  lastName: string;
  firstName: string;
  dateOfBirth: string;
  countryOfBirth: string;
  cityOfBirth: string;
  nationality: string;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  email: string;
  emailConfirm: string;
  phone: string;
  convicted: string;
  visaRefused: string;
  medicalConditions: string;
  terrorism: string;
  deported: string;
  confirmAccurate: boolean;
  acceptTerms: boolean;
}

interface Prefill { firstName?: string; lastName?: string; email?: string; phone?: string; }

export function ETAUKForm({ onComplete, prefill }: { onComplete: (data: any) => void; prefill?: Prefill }) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState<ETAUKFormData>({
    passportPhoto: null,
    passportPhotoUrl: '',
    selfiePhoto: null,
    selfiePhotoUrl: '',
    lastName: prefill?.lastName || '',
    firstName: prefill?.firstName || '',
    dateOfBirth: '',
    countryOfBirth: '',
    cityOfBirth: '',
    nationality: '',
    passportNumber: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    email: prefill?.email || '',
    emailConfirm: prefill?.email || '',
    phone: prefill?.phone || '',
    convicted: 'no',
    visaRefused: 'no',
    medicalConditions: 'no',
    terrorism: 'no',
    deported: 'no',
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
    { value: 'UK', label: 'Royaume-Uni' },
    { value: 'PT', label: 'Portugal' },
    { value: 'BE', label: 'Belgique' },
    { value: 'NL', label: 'Pays-Bas' },
    { value: 'CH', label: 'Suisse' },
  ];

  const updateField = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const uploadFile = async (file: File, fieldName: string) => {
    if (!file) return null;

    setUploading(true);
    try {
      const timestamp = Date.now();
      const fileExt = file.name.split('.').pop();
      const fileName = `eta-uk-${timestamp}-${fieldName}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('applications')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) {
        console.error('Upload error:', uploadError);
        throw uploadError;
      }

      const { data: urlData } = supabase.storage
        .from('applications')
        .getPublicUrl(filePath);

      return urlData.publicUrl;
    } catch (error) {
      console.error('Error uploading file:', error);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = async (field: string, file: File | null) => {
    updateField(field, file);

    if (file) {
      const url = await uploadFile(file, field);
      if (url) {
        updateField(`${field}Url`, url);
      }
    } else {
      updateField(`${field}Url`, '');
    }
  };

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
              {t('form.etaUk.title')}
            </h1>
            <p className="text-gray-500 leading-relaxed">{t('form.etaUk.description')}</p>
          </div>
          <div className="flex gap-3 sm:justify-end">
            {[
              { value: t('form.etaUk.stat1Value'), label: t('form.etaUk.stat1Label') },
              { value: t('form.etaUk.stat2Value'), label: t('form.etaUk.stat2Label') },
              { value: t('form.etaUk.stat3Value'), label: t('form.etaUk.stat3Label') },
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
          <span className="text-sm font-medium text-gray-600">
            {t('form.step')} {currentStep} {t('form.of')} {totalSteps}
          </span>
          <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div className="bg-primary h-3 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">{t('form.passportInfo')}</h2>
            </div>

            {uploading && (
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                <p className="text-sm text-blue-800">{t('form.uploadingMessage')}</p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-6">
              <FileUpload
                label={t('form.passportPhoto')}
                accept="image/*,.pdf"
                value={formData.passportPhoto}
                onChange={(file) => handleFileChange('passportPhoto', file)}
                preview={formData.passportPhotoUrl}
              />
              <FileUpload
                label={t('form.selfiePhoto')}
                accept="image/*,.pdf"
                value={formData.selfiePhoto}
                onChange={(file) => handleFileChange('selfiePhoto', file)}
                preview={formData.selfiePhotoUrl}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.lastName')} value={formData.lastName} onChange={(e) => updateField('lastName', e.target.value)} required />
              <Input label={t('form.firstName')} value={formData.firstName} onChange={(e) => updateField('firstName', e.target.value)} required />
            </div>

            <Input label={t('form.dateOfBirth')} type="date" value={formData.dateOfBirth} onChange={(e) => updateField('dateOfBirth', e.target.value)} required />
            <Select label={t('form.countryOfBirth')} options={countries} value={formData.countryOfBirth} onChange={(e) => updateField('countryOfBirth', e.target.value)} required />
            <Input label={t('form.cityOfBirth')} value={formData.cityOfBirth} onChange={(e) => updateField('cityOfBirth', e.target.value)} required />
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
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">{t('form.securityQuestions')}</h2>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-800">{t('form.honestlyAnswer')}</p>
            </div>

            {[
              { field: 'convicted', question: t('form.convicted') },
              { field: 'visaRefused', question: t('form.visaRefusedUK') },
              { field: 'medicalConditions', question: t('form.medicalConditions') },
              { field: 'terrorism', question: t('form.terrorism') },
              { field: 'deported', question: t('form.deported') },
            ].map((item) => (
              <div key={item.field} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <p className="text-text-dark flex-1">{item.question}</p>
                <div className="flex gap-6 ml-4">
                  {['no', 'yes'].map((val) => (
                    <label key={val} className="flex items-center">
                      <input
                        type="radio"
                        name={item.field}
                        value={val}
                        checked={formData[item.field as keyof ETAUKFormData] === val}
                        onChange={(e) => updateField(item.field, e.target.value)}
                        className="mr-2"
                      />
                      {val === 'no' ? t('form.no') : t('form.yes')}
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
              <CreditCard className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">{t('form.summaryAndPayment')}</h2>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <h3 className="font-heading font-semibold text-lg mb-4">{t('form.summaryAndPayment')}</h3>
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
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
              <h3 className="font-heading font-semibold text-lg mb-3">{t('form.serviceIncludedColon')}</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {[t('form.serviceItem1'), t('form.serviceItem2'), t('form.serviceItem3'), t('form.serviceItem4')].map((item) => (
                  <li key={item} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary-light rounded-lg p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">{t('form.priceDetail')}</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">{t('form.serviceFee')}</span>
                  <span className="font-semibold">€35</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">{t('form.officialFeeUK')}</span>
                  <span className="font-semibold">€34</span>
                </div>
                <div className="border-t-2 border-primary pt-3 flex justify-between">
                  <span className="font-bold text-xl">{t('form.total')}</span>
                  <span className="font-bold text-3xl text-primary">€69</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-start">
                <input type="checkbox" checked={formData.confirmAccurate} onChange={(e) => updateField('confirmAccurate', e.target.checked)} className="mt-1 mr-3" required />
                <span className="text-sm">{t('form.confirmAccuracy')}</span>
              </label>
              <label className="flex items-start">
                <input type="checkbox" checked={formData.acceptTerms} onChange={(e) => updateField('acceptTerms', e.target.checked)} className="mt-1 mr-3" required />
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
            <Button variant="cta" onClick={() => setCurrentStep(currentStep + 1)} className="flex-1">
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
