import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { DisclaimerBanner } from './DisclaimerBanner';
import { InlineLeadCapture } from './InlineLeadCapture';
import { CheckCircle, Clock, Shield, FileText, Globe, HelpCircle } from 'lucide-react';

interface InfoBox {
  label: string;
  value: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface VisaSeoPageProps {
  productCode: string;
  flag: string;
  country: string;
  visaType: string;
  h1: string;
  heroSubtitle: string;
  price: string;
  processingTime: string;
  validity: string;
  stayDuration: string;
  infoBoxes: [InfoBox, InfoBox, InfoBox];
  description: string;
  whoNeedsIt: string;
  requirements: string[];
  steps: { title: string; text: string }[];
  faqs: FAQItem[];
  metaDescription?: string;
  children?: ReactNode;
}

export function VisaSeoPage({
  productCode,
  flag,
  country,
  visaType,
  h1,
  heroSubtitle,
  price,
  processingTime,
  validity,
  stayDuration,
  infoBoxes,
  description,
  whoNeedsIt,
  requirements,
  steps,
  faqs,
}: VisaSeoPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <DisclaimerBanner />

      <section className="py-16 bg-gradient-to-br from-[#1A7F5A] to-[#145E42] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-7xl mb-6">{flag}</div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 leading-tight">
            {h1}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            {heroSubtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-lg">
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-5 py-2">
              <Clock className="w-5 h-5" />
              <span>{processingTime}</span>
            </div>
            <div className="bg-white/10 rounded-full px-5 py-2">
              <span>Validité : {validity}</span>
            </div>
            <div className="bg-[#F5A623] text-white font-bold rounded-full px-5 py-2 text-xl">
              À partir de {price}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="bg-white rounded-2xl shadow-md p-8 mb-8 border-l-4 border-[#1A7F5A]">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-[2]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#1A7F5A] rounded-full w-12 h-12 flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{country}</p>
                    <h2 className="text-2xl font-heading font-bold text-gray-900">{visaType}</h2>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-5">{description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-emerald-50 text-[#1A7F5A] px-3 py-1.5 rounded-full text-sm font-semibold">
                    Traitement {processingTime}
                  </span>
                  <span className="bg-emerald-50 text-[#1A7F5A] px-3 py-1.5 rounded-full text-sm font-semibold">
                    Assistance humaine
                  </span>
                  <span className="bg-emerald-50 text-[#1A7F5A] px-3 py-1.5 rounded-full text-sm font-semibold">
                    Paiement 100% sécurisé
                  </span>
                </div>
              </div>
              <div className="flex-1 border-t md:border-t-0 md:border-l-2 border-gray-100 pt-6 md:pt-0 md:pl-8 flex flex-col gap-4">
                {infoBoxes.map((box, i) => (
                  <div key={i}>
                    <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">{box.label}</div>
                    <div className="font-bold text-gray-800">{box.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div id="lead-form">
            <InlineLeadCapture productCode={productCode} />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h3 className="text-lg font-heading font-bold mb-2">Formulaire simplifié</h3>
              <p className="text-gray-500 text-sm">Remplissez votre demande en moins de 10 minutes depuis chez vous.</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <Shield className="w-10 h-10 text-[#1A7F5A] mx-auto mb-3" />
              <h3 className="text-lg font-heading font-bold mb-2">Vérification experte</h3>
              <p className="text-gray-500 text-sm">Nos experts vérifient chaque dossier avant soumission pour éviter les refus.</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <Clock className="w-10 h-10 text-[#F5A623] mx-auto mb-3" />
              <h3 className="text-lg font-heading font-bold mb-2">Réponse rapide</h3>
              <p className="text-gray-500 text-sm">Recevez votre autorisation directement par email sous {processingTime}.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <FileText className="w-6 h-6 text-[#1A7F5A]" />
                <h2 className="text-xl font-heading font-bold">Qui est concerné ?</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">{whoNeedsIt}</p>

              <div className="mt-6">
                <h3 className="font-bold text-gray-800 mb-3">Documents requis :</h3>
                <ul className="space-y-2">
                  {requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Clock className="w-6 h-6 text-[#1A7F5A]" />
                <h2 className="text-xl font-heading font-bold">Comment ça marche ?</h2>
              </div>
              <ol className="space-y-4">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#1A7F5A] text-white flex items-center justify-center flex-shrink-0 font-bold text-sm">
                      {i + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm">{step.title}</div>
                      <div className="text-gray-500 text-sm">{step.text}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm mb-12">
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="w-6 h-6 text-[#1A7F5A]" />
              <h2 className="text-2xl font-heading font-bold">Questions fréquentes — {visaType} {country}</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {faqs.map((faq, i) => (
                <details key={i} className="py-4 group">
                  <summary className="flex justify-between items-center cursor-pointer font-semibold text-gray-800 list-none">
                    {faq.question}
                    <span className="text-[#1A7F5A] text-xl group-open:rotate-45 transition-transform ml-4 flex-shrink-0">+</span>
                  </summary>
                  <p className="mt-3 text-gray-600 leading-relaxed text-sm">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#1A7F5A] to-[#145E42] rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-heading font-bold mb-3">Prêt à faire votre demande de {visaType} ?</h2>
            <p className="text-white/85 mb-6 max-w-lg mx-auto">
              Commencez votre dossier maintenant. Réponse sous {processingTime} — Séjour jusqu'à {stayDuration}.
            </p>
            <button
              onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#F5A623] hover:bg-[#e09515] text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Commencer ma demande
            </button>
          </div>
        </div>
      </section>

      <DisclaimerBanner />
      <Footer />
    </div>
  );
}
