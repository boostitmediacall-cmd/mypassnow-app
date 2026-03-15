import { VisaSeoPage } from '../components/VisaSeoPage';

export function EvisitorAustraliaPage() {
  return (
    <VisaSeoPage
      productCode="evisitor"
      flag="🇦🇺"
      country="Australie"
      visaType="eVisitor"
      h1="eVisitor Australie — Visa Électronique pour Européens 2024"
      heroSubtitle="Les citoyens européens peuvent visiter l'Australie sans visa grâce à l'eVisitor. Séjour 3 mois, validité 12 mois. Obtenez le vôtre en 24h."
      price="59 €"
      processingTime="48h"
      validity="12 mois / entrées multiples"
      stayDuration="3 mois"
      infoBoxes={[
        { label: 'Frais gouvernementaux australiens', value: 'Gratuits (inclus)' },
        { label: 'Validité', value: '12 mois / entrées multiples' },
        { label: 'Délai de traitement', value: 'Sous 48h' },
      ]}
      description="L'eVisitor (sous-classe 651) est un visa électronique gratuit accordé aux citoyens de pays européens et d'autres pays sélectionnés pour visiter l'Australie à des fins touristiques ou professionnelles. Il est lié électroniquement à votre passeport et valable 12 mois à compter de l'approbation, avec des entrées multiples et un séjour maximum de 3 mois par visite. MyPassNow gère votre dossier de A à Z pour garantir une demande réussie."
      whoNeedsIt="L'eVisitor est disponible pour les citoyens de la plupart des pays de l'Union Européenne, dont la France, la Belgique, l'Allemagne, l'Italie, l'Espagne, ainsi que la Suisse, Monaco, San Marin, Andorre et d'autres pays européens. Il est destiné aux touristes, aux voyages en famille, aux conférences professionnelles ou aux séjours éducatifs courts."
      requirements={[
        'Passeport d\'un pays européen éligible (valide au moins 6 mois)',
        'Adresse email valide',
        'Aucun antécédent judiciaire grave',
        'Bonne santé (conditions médicales à déclarer)',
        'Fonds suffisants pour couvrir votre séjour',
      ]}
      steps={[
        { title: 'Remplissez le formulaire MyPassNow', text: 'Complétez vos informations personnelles, vos antécédents de voyage et vos détails de passeport.' },
        { title: 'Contrôle de votre dossier', text: 'Nos experts vérifient chaque information pour s\'assurer que votre demande est conforme aux exigences du Département des Affaires Intérieures australien.' },
        { title: 'Soumission officielle', text: 'Votre demande est transmise directement au gouvernement australien.' },
        { title: 'Réception de l\'eVisitor', text: 'Votre visa électronique est enregistré dans notre système et vous recevez la confirmation par email.' },
      ]}
      faqs={[
        { question: "L'eVisitor australien est-il vraiment gratuit ?", answer: "Oui, les frais de visa australien pour l'eVisitor sont gratuits auprès du gouvernement australien. MyPassNow facture uniquement ses frais de service pour la préparation et la vérification de votre dossier." },
        { question: "Puis-je travailler en Australie avec un eVisitor ?", answer: "Non. L'eVisitor autorise uniquement le tourisme, les visites familiales et les voyages d'affaires (réunions, conférences, sans emploi rémunéré). Pour travailler en Australie, vous devez obtenir un visa de travail ou un Working Holiday Visa." },
        { question: "Combien de temps à l'avance dois-je demander l'eVisitor ?", answer: "Nous recommandons de soumettre votre demande au moins 2 semaines avant votre départ pour avoir le temps de corriger tout problème éventuel. En pratique, la majorité des demandes sont approuvées en 48 à 72 heures." },
        { question: "Puis-je prolonger mon séjour en Australie avec un eVisitor ?", answer: "Non. L'eVisitor autorise un séjour maximum de 3 mois par visite et ne peut pas être prolongé depuis l'Australie. Pour rester plus longtemps, vous devrez quitter l'Australie et demander un nouveau visa approprié." },
        { question: "L'eVisitor est-il lié à mon passeport ?", answer: "Oui, l'eVisitor est lié électroniquement à votre numéro de passeport. Si vous renouvelez votre passeport, vous devrez demander un nouvel eVisitor car l'ancien visa ne sera plus valide pour votre nouveau passeport." },
      ]}
    />
  );
}
