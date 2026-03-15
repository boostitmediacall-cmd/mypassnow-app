import { useState } from 'react';
import { User, Plane, Shield, CreditCard, CheckCircle2 } from 'lucide-react';
import { Button, Input, Select } from '../ui';
import { FileUpload } from '../FileUpload';
import { supabase } from '../../lib/supabase';
import { useLanguage } from '../../context/LanguageContext';

interface ESTAFormData {
  passportPhoto: File | null;
  passportPhotoUrl: string;
  selfiePhoto: File | null;
  selfiePhotoUrl: string;
  lastName: string;
  firstName: string;
  otherNames: string;
  dateOfBirth: string;
  cityOfBirth: string;
  countryOfBirth: string;
  nationality: string;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  issuingCountry: string;
  email: string;
  emailConfirm: string;
  street: string;
  city: string;
  zipCode: string;
  country: string;
  phone: string;
  fatherFirstName: string;
  fatherLastName: string;
  motherFirstName: string;
  motherLastName: string;
  socialMedia: Array<{ platform: string; username: string }>;
  otherEmails: string;
  otherPhones: string;
  employerName: string;
  employerAddress: string;
  jobTitle: string;
  travelPurpose: string;
  arrivalDate: string;
  usAddress: string;
  usContactName: string;
  usContactPhone: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelationship: string;
  transitCountry: string;
  physicalDisorder: string;
  drugUse: string;
  arrested: string;
  terrorism: string;
  espionage: string;
  genocide: string;
  moneyLaundering: string;
  visaRefused: string;
  overstayed: string;
  confirmAccurate: boolean;
  acceptTerms: boolean;
}

interface Prefill { firstName?: string; lastName?: string; email?: string; phone?: string; }

export function ESTAForm({ onComplete, prefill }: { onComplete: (data: any) => void; prefill?: Prefill }) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState<ESTAFormData>({
    passportPhoto: null,
    passportPhotoUrl: '',
    selfiePhoto: null,
    selfiePhotoUrl: '',
    lastName: prefill?.lastName || '',
    firstName: prefill?.firstName || '',
    otherNames: '',
    dateOfBirth: '',
    cityOfBirth: '',
    countryOfBirth: '',
    nationality: '',
    passportNumber: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    issuingCountry: '',
    email: prefill?.email || '',
    emailConfirm: prefill?.email || '',
    street: '',
    city: '',
    zipCode: '',
    country: '',
    phone: prefill?.phone || '',
    fatherFirstName: '',
    fatherLastName: '',
    motherFirstName: '',
    motherLastName: '',
    socialMedia: [{ platform: '', username: '' }],
    otherEmails: '',
    otherPhones: '',
    employerName: '',
    employerAddress: '',
    jobTitle: '',
    travelPurpose: 'Tourism',
    arrivalDate: '',
    usAddress: '',
    usContactName: '',
    usContactPhone: '',
    emergencyName: '',
    emergencyPhone: '',
    emergencyRelationship: '',
    transitCountry: 'no',
    physicalDisorder: 'no',
    drugUse: 'no',
    arrested: 'no',
    terrorism: 'no',
    espionage: 'no',
    genocide: 'no',
    moneyLaundering: 'no',
    visaRefused: 'no',
    overstayed: 'no',
    confirmAccurate: false,
    acceptTerms: false,
  });

  const totalSteps = 6;
  const progress = (currentStep / totalSteps) * 100;

  const updateField = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const addSocialMedia = () => {
    setFormData({
      ...formData,
      socialMedia: [...formData.socialMedia, { platform: '', username: '' }],
    });
  };

  const updateSocialMedia = (index: number, field: 'platform' | 'username', value: string) => {
    const updated = [...formData.socialMedia];
    updated[index][field] = value;
    setFormData({ ...formData, socialMedia: updated });
  };

  const uploadFile = async (file: File, fieldName: string) => {
    if (!file) return null;
    setUploading(true);
    try {
      const timestamp = Date.now();
      const fileExt = file.name.split('.').pop();
      const fileName = `esta-${timestamp}-${fieldName}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('applications')
        .upload(fileName, file, { cacheControl: '3600', upsert: false });
      if (uploadError) throw uploadError;
      const { data: urlData } = supabase.storage.from('applications').getPublicUrl(fileName);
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
      if (url) updateField(`${field}Url`, url);
    } else {
      updateField(`${field}Url`, '');
    }
  };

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
              {t('form.esta.title')}
            </h1>
            <p className="text-gray-500 leading-relaxed">{t('form.esta.description')}</p>
          </div>
          <div className="flex gap-3 sm:justify-end">
            {[
              { value: t('form.esta.stat1Value'), label: t('form.esta.stat1Label') },
              { value: t('form.esta.stat2Value'), label: t('form.esta.stat2Label') },
              { value: t('form.esta.stat3Value'), label: t('form.esta.stat3Label') },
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

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-800 font-medium">{t('form.infoTakesMinutes')}</p>
            </div>

            {uploading && (
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                <p className="text-sm text-blue-800">{t('form.uploadingMessage')}</p>
              </div>
            )}

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-800">{t('form.uploadPassportHint')}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <FileUpload
                  label={t('form.passportPhoto')}
                  accept="image/*,.pdf"
                  value={formData.passportPhoto}
                  onChange={(file) => handleFileChange('passportPhoto', file)}
                  preview={formData.passportPhotoUrl}
                />
                <p className="text-xs text-gray-600">{t('form.passportPhotoHint')}</p>
              </div>
              <div className="space-y-2">
                <FileUpload
                  label={t('form.selfiePhoto')}
                  accept="image/*,.pdf"
                  value={formData.selfiePhoto}
                  onChange={(file) => handleFileChange('selfiePhoto', file)}
                  preview={formData.selfiePhotoUrl}
                />
                <p className="text-xs text-gray-600">{t('form.selfiePhotoHint')}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.lastName')} value={formData.lastName} onChange={(e) => updateField('lastName', e.target.value)} required />
              <Input label={t('form.firstName')} value={formData.firstName} onChange={(e) => updateField('firstName', e.target.value)} required />
            </div>

            <Input label={t('form.otherNames')} value={formData.otherNames} onChange={(e) => updateField('otherNames', e.target.value)} />

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.dateOfBirth')} type="date" value={formData.dateOfBirth} onChange={(e) => updateField('dateOfBirth', e.target.value)} required />
              <Input label={t('form.cityOfBirth')} value={formData.cityOfBirth} onChange={(e) => updateField('cityOfBirth', e.target.value)} required />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Select label={t('form.countryOfBirth')} options={countries} value={formData.countryOfBirth} onChange={(e) => updateField('countryOfBirth', e.target.value)} required />
              <Select label={t('form.nationality')} options={countries} value={formData.nationality} onChange={(e) => updateField('nationality', e.target.value)} required />
            </div>

            <Input label={t('form.passportNumber')} value={formData.passportNumber} onChange={(e) => updateField('passportNumber', e.target.value)} required />

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.passportIssueDate')} type="date" value={formData.passportIssueDate} onChange={(e) => updateField('passportIssueDate', e.target.value)} required />
              <Input label={t('form.passportExpiryDate')} type="date" value={formData.passportExpiryDate} onChange={(e) => updateField('passportExpiryDate', e.target.value)} required />
            </div>

            <Select label={t('form.issuingCountry')} options={countries} value={formData.issuingCountry} onChange={(e) => updateField('issuingCountry', e.target.value)} required />

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.email')} type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} required />
              <Input label={t('form.emailConfirm')} type="email" value={formData.emailConfirm} onChange={(e) => updateField('emailConfirm', e.target.value)} required />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">{t('form.personalInfo')}</h2>
            </div>

            <Input label={t('form.street')} value={formData.street} onChange={(e) => updateField('street', e.target.value)} required />

            <div className="grid sm:grid-cols-3 gap-6">
              <Input label={t('form.city')} value={formData.city} onChange={(e) => updateField('city', e.target.value)} required />
              <Input label={t('form.zipCode')} value={formData.zipCode} onChange={(e) => updateField('zipCode', e.target.value)} required />
              <Select label={t('form.country')} options={countries} value={formData.country} onChange={(e) => updateField('country', e.target.value)} required />
            </div>

            <Input label={t('form.phone')} type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)} required />

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.fatherFirstName')} value={formData.fatherFirstName} onChange={(e) => updateField('fatherFirstName', e.target.value)} required />
              <Input label={t('form.fatherLastName')} value={formData.fatherLastName} onChange={(e) => updateField('fatherLastName', e.target.value)} required />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Input label={t('form.motherFirstName')} value={formData.motherFirstName} onChange={(e) => updateField('motherFirstName', e.target.value)} required />
              <Input label={t('form.motherLastName')} value={formData.motherLastName} onChange={(e) => updateField('motherLastName', e.target.value)} required />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">{t('form.socialMedia')}</label>
              {formData.socialMedia.map((social, index) => (
                <div key={index} className="grid sm:grid-cols-2 gap-4 mb-3">
                  <Select
                    label={t('form.platform')}
                    options={[
                      { value: '', label: t('form.selectPlatform') },
                      { value: 'Facebook', label: 'Facebook' },
                      { value: 'Instagram', label: 'Instagram' },
                      { value: 'Twitter', label: 'Twitter / X' },
                      { value: 'LinkedIn', label: 'LinkedIn' },
                      { value: 'TikTok', label: 'TikTok' },
                      { value: 'None', label: t('form.none') },
                    ]}
                    value={social.platform}
                    onChange={(e) => updateSocialMedia(index, 'platform', e.target.value)}
                  />
                  <Input label={t('form.username')} value={social.username} onChange={(e) => updateSocialMedia(index, 'username', e.target.value)} />
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addSocialMedia}>{t('form.addAccount')}</Button>
            </div>

            <Input label={t('form.otherEmails')} value={formData.otherEmails} onChange={(e) => updateField('otherEmails', e.target.value)} />
            <Input label={t('form.otherPhones')} value={formData.otherPhones} onChange={(e) => updateField('otherPhones', e.target.value)} />
            <Input label={t('form.employerName')} value={formData.employerName} onChange={(e) => updateField('employerName', e.target.value)} />
            <Input label={t('form.employerAddress')} value={formData.employerAddress} onChange={(e) => updateField('employerAddress', e.target.value)} />
            <Input label={t('form.jobTitle')} value={formData.jobTitle} onChange={(e) => updateField('jobTitle', e.target.value)} />
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Plane className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">{t('form.travelInfo')}</h2>
            </div>

            <Select
              label={t('form.travelPurpose')}
              options={[
                { value: 'Tourism', label: t('form.tourism') },
                { value: 'Business', label: t('form.business') },
                { value: 'Transit', label: t('form.transit') },
              ]}
              value={formData.travelPurpose}
              onChange={(e) => updateField('travelPurpose', e.target.value)}
              required
            />

            <Input label={t('form.arrivalDateUS')} type="date" value={formData.arrivalDate} onChange={(e) => updateField('arrivalDate', e.target.value)} required />
            <Input label={t('form.usAddress')} value={formData.usAddress} onChange={(e) => updateField('usAddress', e.target.value)} required />
            <Input label={t('form.usContactName')} value={formData.usContactName} onChange={(e) => updateField('usContactName', e.target.value)} />
            <Input label={t('form.usContactPhone')} type="tel" value={formData.usContactPhone} onChange={(e) => updateField('usContactPhone', e.target.value)} />
            <Input label={t('form.emergencyName')} value={formData.emergencyName} onChange={(e) => updateField('emergencyName', e.target.value)} required />
            <Input label={t('form.emergencyPhone')} type="tel" value={formData.emergencyPhone} onChange={(e) => updateField('emergencyPhone', e.target.value)} required />
            <Input label={t('form.emergencyRelationship')} value={formData.emergencyRelationship} onChange={(e) => updateField('emergencyRelationship', e.target.value)} required />

            <div>
              <label className="block text-sm font-medium mb-2">{t('form.transitCountry')}</label>
              <div className="flex gap-6">
                {['no', 'yes'].map((val) => (
                  <label key={val} className="flex items-center">
                    <input type="radio" value={val} checked={formData.transitCountry === val} onChange={(e) => updateField('transitCountry', e.target.value)} className="mr-2" />
                    {val === 'no' ? t('form.no') : t('form.yes')}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">{t('form.securityQuestions')}</h2>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
              <p className="text-sm text-blue-800">{t('form.honestlyAnswer')}</p>
            </div>

            {[
              { field: 'physicalDisorder', question: t('form.physicalDisorder') },
              { field: 'drugUse', question: t('form.drugUse') },
              { field: 'arrested', question: t('form.arrested') },
              { field: 'terrorism', question: t('form.terrorism') },
              { field: 'espionage', question: t('form.espionage') },
              { field: 'genocide', question: t('form.genocide') },
              { field: 'moneyLaundering', question: t('form.moneyLaundering') },
              { field: 'visaRefused', question: t('form.visaRefusedUSA') },
              { field: 'overstayed', question: t('form.overstayed') },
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
                        checked={formData[item.field as keyof ESTAFormData] === val}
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

        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">{t('form.verifyInfo')}</h2>
            </div>

            <p className="text-gray-700 mb-6">{t('form.verifyBeforeSubmit')}</p>

            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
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
              </div>
            </div>
          </div>
        )}

        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">{t('form.summaryAndPayment')}</h2>
            </div>

            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 space-y-3">
              <h3 className="font-heading font-semibold text-lg mb-4 text-green-900">{t('form.serviceIncluded')}</h3>
              <div className="space-y-3">
                {[t('form.serviceItem1'), t('form.serviceItem2'), t('form.serviceItem3'), t('form.serviceItem4')].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-green-900">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary-light rounded-lg p-6">
              <h3 className="font-heading font-semibold text-lg mb-4">{t('form.priceDetail')}</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">{t('form.serviceFee')}</span>
                  <span className="font-semibold">€39</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">{t('form.officialFeeESTA')}</span>
                  <span className="font-semibold">€40</span>
                </div>
                <div className="border-t-2 border-primary pt-3 flex justify-between">
                  <span className="font-bold text-xl">{t('form.total')}</span>
                  <span className="font-bold text-3xl text-primary">€79</span>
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
              {currentStep === 5 ? t('form.modifyInfo') : t('form.previous')}
            </Button>
          )}
          {currentStep < totalSteps ? (
            <Button variant="cta" onClick={() => setCurrentStep(currentStep + 1)} className="flex-1">
              {currentStep === 5 ? t('form.continueToPayment') : t('form.next')}
            </Button>
          ) : (
            <button
              onClick={() => {
                if (!formData.confirmAccurate || !formData.acceptTerms) {
                  alert(t('form.checkBothBoxes'));
                  return;
                }
                onComplete(formData);
              }}
              className="flex-1 w-full py-4 rounded-xl font-bold text-white text-lg transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#F5A623' }}
            >
              {t('form.esta.payButton')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
