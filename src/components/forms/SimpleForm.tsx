import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Button, Input } from '../ui';
import { User, CreditCard } from 'lucide-react';

interface SimpleFormProps {
  productCode: string;
  steps: number;
  onComplete: (data: any) => void;
}

export function SimpleForm({ productCode, steps, onComplete }: SimpleFormProps) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    dateOfBirth: '',
    passportNumber: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    nationality: '',
    email: '',
    phone: '',
  });

  const handleNext = () => {
    if (currentStep < steps) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const progressPercentage = (currentStep / steps) * 100;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-text-grey">
            {t('form.step')} {currentStep} {t('form.of')} {steps}
          </span>
          <span className="text-sm font-medium text-primary">
            {progressPercentage.toFixed(0)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">
                {t('form.passportInfo')}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Input
                label={t('form.lastName')}
                required
                value={formData.lastName}
                onChange={(e) => updateFormData('lastName', e.target.value)}
              />
              <Input
                label={t('form.firstName')}
                required
                value={formData.firstName}
                onChange={(e) => updateFormData('firstName', e.target.value)}
              />
            </div>

            <Input
              label={t('form.dateOfBirth')}
              type="date"
              required
              value={formData.dateOfBirth}
              onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
            />

            <Input
              label={t('form.passportNumber')}
              required
              value={formData.passportNumber}
              onChange={(e) => updateFormData('passportNumber', e.target.value)}
            />

            <div className="grid sm:grid-cols-2 gap-6">
              <Input
                label={t('form.passportIssueDate')}
                type="date"
                required
                value={formData.passportIssueDate}
                onChange={(e) => updateFormData('passportIssueDate', e.target.value)}
              />
              <Input
                label={t('form.passportExpiryDate')}
                type="date"
                required
                value={formData.passportExpiryDate}
                onChange={(e) => updateFormData('passportExpiryDate', e.target.value)}
              />
            </div>

            <Input
              label={t('form.email')}
              type="email"
              required
              value={formData.email}
              onChange={(e) => updateFormData('email', e.target.value)}
            />

            <Input
              label={t('form.phone')}
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => updateFormData('phone', e.target.value)}
            />
          </div>
        )}

        {currentStep === steps && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-heading font-bold">
                {t('form.summary')}
              </h2>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex justify-between mb-4">
                <span className="font-bold text-lg">{t('form.total')}</span>
                <span className="font-bold text-2xl text-primary">
                  €{productCode === 'esta' ? '79' : productCode === 'eta-uk' ? '69' : '59'}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-start gap-3">
                <input type="checkbox" required className="mt-1" />
                <span className="text-sm text-text-dark">
                  {t('form.confirmAccuracy')}
                </span>
              </label>
              <label className="flex items-start gap-3">
                <input type="checkbox" required className="mt-1" />
                <span className="text-sm text-text-dark">
                  {t('form.acceptTerms')}
                </span>
              </label>
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-8">
          {currentStep > 1 && (
            <Button
              variant="secondary"
              onClick={handleBack}
              className="flex-1"
            >
              {t('form.back')}
            </Button>
          )}
          <Button
            variant="cta"
            onClick={handleNext}
            className="flex-1"
          >
            {currentStep === steps ? t('form.proceedToPayment') : t('form.next')}
          </Button>
        </div>
      </div>
    </div>
  );
}
