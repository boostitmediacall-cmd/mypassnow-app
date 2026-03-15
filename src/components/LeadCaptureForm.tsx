import { useState, FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button, Input } from './ui';
import { supabase } from '../lib/supabase';

interface LeadCaptureFormProps {
  productCode: string;
  onSuccess: (leadId: string) => void;
}

export function LeadCaptureForm({ productCode, onSuccess }: LeadCaptureFormProps) {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data, error: submitError } = await supabase
        .from('leads')
        .insert({
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          product_code: productCode,
          status: 'lead',
          language: language,
        })
        .select()
        .single();

      if (submitError) throw submitError;

      if (data) {
        onSuccess(data.id);
      }
    } catch (err) {
      setError(t('form.errorSubmitting'));
      console.error('Lead capture error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-heading font-bold text-text-dark mb-2 text-center">
        {t('leadForm.title')}
      </h2>
      <p className="text-text-grey mb-8 text-center">
        {t('leadForm.subtitle')}
      </p>

      {error && (
        <div className="bg-error/10 text-error px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <Input
          label={t('form.firstName')}
          required
          value={formData.firstName}
          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          disabled={loading}
        />
        <Input
          label={t('form.lastName')}
          required
          value={formData.lastName}
          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          disabled={loading}
        />
      </div>

      <div className="space-y-6 mb-8">
        <Input
          label={t('form.email')}
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          disabled={loading}
        />
        <Input
          label={t('form.phone')}
          type="tel"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          disabled={loading}
        />
      </div>

      <Button
        type="submit"
        variant="cta"
        size="lg"
        fullWidth
        disabled={loading}
      >
        {loading ? t('form.submitting') : t('leadForm.startButton')}
      </Button>
    </form>
  );
}
