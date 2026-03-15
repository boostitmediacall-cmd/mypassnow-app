import { useState } from 'react';
import { Lock, Upload, CheckCircle } from 'lucide-react';
import { Button, Input, Select, Card } from './ui';
import { supabase } from '../lib/supabase';

interface FormData {
  passportPhoto: File | null;
  selfiePhoto: File | null;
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
  passportCountry: string;
  email: string;
  confirmEmail: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
  fatherLastName: string;
  fatherFirstName: string;
  motherLastName: string;
  motherFirstName: string;
  currentEmployer: string;
  travelPurpose: string;
  arrivalDate: string;
  usHotel: string;
  usContact: string;
  emergencyContact: string;
  securityQuestions: boolean[];
}

const initialFormData: FormData = {
  passportPhoto: null,
  selfiePhoto: null,
  lastName: '',
  firstName: '',
  otherNames: '',
  dateOfBirth: '',
  cityOfBirth: '',
  countryOfBirth: '',
  nationality: '',
  passportNumber: '',
  passportIssueDate: '',
  passportExpiryDate: '',
  passportCountry: '',
  email: '',
  confirmEmail: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
  phone: '',
  fatherLastName: '',
  fatherFirstName: '',
  motherLastName: '',
  motherFirstName: '',
  currentEmployer: '',
  travelPurpose: 'tourism',
  arrivalDate: '',
  usHotel: '',
  usContact: '',
  emergencyContact: '',
  securityQuestions: Array(9).fill(false),
};

const countries = [
  { value: '', label: 'Select a country' },
  { value: 'FR', label: 'France' },
  { value: 'ES', label: 'Spain' },
  { value: 'IT', label: 'Italy' },
  { value: 'DE', label: 'Germany' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'PT', label: 'Portugal' },
];

export function ApplicationForm({ productCode }: { productCode: string }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [saveStatus, setSaveStatus] = useState('');

  const steps = [
    'Passport Information',
    'Personal Information',
    'Travel Information',
    'Security Questions',
    'Summary & Payment',
  ];

  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaveStatus('Progress saved');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    alert('Payment integration would go here. Application submitted!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-heading font-bold text-primary">
                {productCode} Application
              </h2>
              {saveStatus && (
                <div className="flex items-center text-success text-sm">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  {saveStatus}
                </div>
              )}
            </div>

            <div className="relative">
              <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex-1 ${index < steps.length - 1 ? 'relative' : ''}`}
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                          index + 1 === currentStep
                            ? 'bg-primary text-white'
                            : index + 1 < currentStep
                            ? 'bg-success text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {index + 1}
                      </div>
                      <p className="text-xs mt-2 text-center hidden sm:block">
                        {step}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`absolute top-5 left-1/2 w-full h-0.5 ${
                          index + 1 < currentStep ? 'bg-success' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-primary-light border-l-4 border-primary p-4 rounded">
            <div className="flex items-center text-sm text-text-dark">
              <Lock className="w-4 h-4 mr-2" />
              Your data is encrypted and never shared
            </div>
          </div>
        </div>

        <Card padding="lg">
          {currentStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-heading font-bold mb-6">
                Step 1: Passport Information
              </h3>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Passport Photo
                  </label>
                  <div className="border-2 border-dashed border-primary rounded-lg p-8 text-center hover:bg-primary-light/50 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm text-text-grey">
                      Upload your passport photo
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          updateField('passportPhoto', e.target.files[0]);
                        }
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Selfie Photo
                  </label>
                  <div className="border-2 border-dashed border-primary rounded-lg p-8 text-center hover:bg-primary-light/50 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm text-text-grey">
                      Upload a selfie photo
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          updateField('selfiePhoto', e.target.files[0]);
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Last Name"
                  required
                  value={formData.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                />
                <Input
                  label="First Name"
                  required
                  value={formData.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                />
              </div>

              <Input
                label="Other Names / Maiden Name"
                value={formData.otherNames}
                onChange={(e) => updateField('otherNames', e.target.value)}
              />

              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Date of Birth"
                  type="date"
                  required
                  value={formData.dateOfBirth}
                  onChange={(e) => updateField('dateOfBirth', e.target.value)}
                />
                <Input
                  label="City of Birth"
                  required
                  value={formData.cityOfBirth}
                  onChange={(e) => updateField('cityOfBirth', e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Select
                  label="Country of Birth"
                  required
                  options={countries}
                  value={formData.countryOfBirth}
                  onChange={(e) => updateField('countryOfBirth', e.target.value)}
                />
                <Select
                  label="Nationality"
                  required
                  options={countries}
                  value={formData.nationality}
                  onChange={(e) => updateField('nationality', e.target.value)}
                />
              </div>

              <Input
                label="Passport Number"
                required
                value={formData.passportNumber}
                onChange={(e) => updateField('passportNumber', e.target.value)}
              />

              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Passport Issue Date"
                  type="date"
                  required
                  value={formData.passportIssueDate}
                  onChange={(e) => updateField('passportIssueDate', e.target.value)}
                />
                <Input
                  label="Passport Expiry Date"
                  type="date"
                  required
                  value={formData.passportExpiryDate}
                  onChange={(e) => updateField('passportExpiryDate', e.target.value)}
                  helperText="Must be valid for at least 6 months"
                />
              </div>

              <Select
                label="Country of Passport Issuance"
                required
                options={countries}
                value={formData.passportCountry}
                onChange={(e) => updateField('passportCountry', e.target.value)}
              />

              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Email Address"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
                <Input
                  label="Confirm Email Address"
                  type="email"
                  required
                  value={formData.confirmEmail}
                  onChange={(e) => updateField('confirmEmail', e.target.value)}
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-heading font-bold mb-6">
                Step 2: Personal Information
              </h3>

              <Input
                label="Street Address"
                required
                value={formData.address}
                onChange={(e) => updateField('address', e.target.value)}
              />

              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="City"
                  required
                  value={formData.city}
                  onChange={(e) => updateField('city', e.target.value)}
                />
                <Input
                  label="Postal Code"
                  required
                  value={formData.postalCode}
                  onChange={(e) => updateField('postalCode', e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Select
                  label="Country"
                  required
                  options={countries}
                  value={formData.country}
                  onChange={(e) => updateField('country', e.target.value)}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Father's Last Name"
                  value={formData.fatherLastName}
                  onChange={(e) => updateField('fatherLastName', e.target.value)}
                />
                <Input
                  label="Father's First Name"
                  value={formData.fatherFirstName}
                  onChange={(e) => updateField('fatherFirstName', e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Mother's Last Name"
                  value={formData.motherLastName}
                  onChange={(e) => updateField('motherLastName', e.target.value)}
                />
                <Input
                  label="Mother's First Name"
                  value={formData.motherFirstName}
                  onChange={(e) => updateField('motherFirstName', e.target.value)}
                />
              </div>

              <Input
                label="Current Employer (Optional)"
                value={formData.currentEmployer}
                onChange={(e) => updateField('currentEmployer', e.target.value)}
              />
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl font-heading font-bold mb-6">
                Step 3: Travel Information
              </h3>

              <Select
                label="Purpose of Travel"
                required
                options={[
                  { value: 'tourism', label: 'Tourism' },
                  { value: 'business', label: 'Business' },
                  { value: 'transit', label: 'Transit' },
                ]}
                value={formData.travelPurpose}
                onChange={(e) => updateField('travelPurpose', e.target.value)}
              />

              <Input
                label="Expected Arrival Date"
                type="date"
                required
                value={formData.arrivalDate}
                onChange={(e) => updateField('arrivalDate', e.target.value)}
              />

              <Input
                label="US Accommodation (Hotel name and address)"
                required
                value={formData.usHotel}
                onChange={(e) => updateField('usHotel', e.target.value)}
              />

              <Input
                label="US Contact (Name, address, phone)"
                required
                value={formData.usContact}
                onChange={(e) => updateField('usContact', e.target.value)}
              />

              <Input
                label="Emergency Contact (Name, email, phone)"
                required
                value={formData.emergencyContact}
                onChange={(e) => updateField('emergencyContact', e.target.value)}
              />
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <h3 className="text-xl font-heading font-bold mb-6">
                Step 4: Security Questions
              </h3>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                <p className="text-sm text-blue-800">
                  Please answer honestly. These questions are required by US authorities.
                  Most travelers answer No to all questions.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  'Do you have a contagious disease?',
                  'Do you have a mental or physical disorder?',
                  'Have you ever been involved with drug use or trafficking?',
                  'Have you ever been arrested or convicted?',
                  'Have you ever been involved in terrorist activities?',
                  'Have you ever been involved in espionage?',
                  'Have you ever been involved in genocide?',
                  'Have you been previously refused a US visa or ESTA?',
                  'Have you overstayed on a previous US visit?',
                ].map((question, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <p className="text-text-dark flex-1">{question}</p>
                    <div className="flex gap-4 ml-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name={`security-${index}`}
                          checked={!formData.securityQuestions[index]}
                          onChange={() => {
                            const newQuestions = [...formData.securityQuestions];
                            newQuestions[index] = false;
                            updateField('securityQuestions', newQuestions);
                          }}
                          className="mr-2"
                        />
                        No
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name={`security-${index}`}
                          checked={formData.securityQuestions[index]}
                          onChange={() => {
                            const newQuestions = [...formData.securityQuestions];
                            newQuestions[index] = true;
                            updateField('securityQuestions', newQuestions);
                          }}
                          className="mr-2"
                        />
                        Yes
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <h3 className="text-xl font-heading font-bold mb-6">
                Step 5: Summary & Payment
              </h3>

              <div className="bg-primary-light p-6 rounded-lg mb-6">
                <h4 className="font-heading font-semibold mb-4">Price Breakdown</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Service fee:</span>
                    <span>€39</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Official ESTA fee:</span>
                    <span>€40</span>
                  </div>
                  <div className="border-t border-primary pt-2 flex justify-between font-bold">
                    <span>Total:</span>
                    <span>€79</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="flex items-start">
                  <input type="checkbox" className="mt-1 mr-3" required />
                  <span className="text-sm">
                    I confirm all information is accurate and complete
                  </span>
                </label>
                <label className="flex items-start">
                  <input type="checkbox" className="mt-1 mr-3" required />
                  <span className="text-sm">
                    I accept the Terms of Service and Privacy Policy
                  </span>
                </label>
                <label className="flex items-start">
                  <input type="checkbox" className="mt-1 mr-3" required />
                  <span className="text-sm">
                    I understand MyPassNow is a private assistance service, not a
                    government website
                  </span>
                </label>
              </div>

              <Button
                variant="cta"
                size="lg"
                fullWidth
                onClick={handleSubmit}
              >
                Proceed to Payment
              </Button>

              <p className="text-center text-sm text-text-grey">
                You will not be charged until you click Pay
              </p>
            </div>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t">
            {currentStep > 1 && (
              <Button variant="outline" onClick={prevStep}>
                Previous
              </Button>
            )}
            {currentStep < 5 && (
              <Button
                variant="cta"
                onClick={nextStep}
                className={currentStep === 1 ? 'ml-auto' : ''}
              >
                Next Step
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
