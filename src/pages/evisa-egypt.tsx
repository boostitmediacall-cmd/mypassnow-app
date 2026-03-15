import { VisaSeoPage } from '../components/VisaSeoPage';

export function EvisaEgyptPage() {
  return (
    <VisaSeoPage
      productCode="evisa-egypt"
      flag="🇪🇬"
      country="Égypte"
      visaType="e-Visa Égypte"
      h1="e-Visa Égypte — Visa Électronique pour le Caire et Louxor 2024"
      heroSubtitle="Visitez les pyramides de Gizeh, le Nil et la mer Rouge avec votre e-Visa égyptien obtenu en ligne. Traitement rapide sous 48h."
      price="59 €"
      processingTime="48h"
      validity="90 jours"
      stayDuration="30 jours"
      infoBoxes={[
        { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '90 jours à compter de la délivrance' },
        { label: 'Délai de traitement', value: 'Sous 48h' },
      ]}
      description="L'e-Visa Égypte est le visa électronique officiel permettant aux touristes étrangers de visiter l'Égypte sans avoir à se rendre dans une ambassade. Disponible en deux options — entrée simple ou entrées multiples — il autorise des séjours touristiques jusqu'à 30 jours sur une validité de 90 jours. MyPassNow prend en charge votre demande pour vous éviter les files d'attente et les complications administratives."
      whoNeedsIt="L'e-Visa Égypte est disponible pour les ressortissants de nombreux pays, dont la France, la Belgique, la Suisse et d'autres pays européens. Les détenteurs de passeports de certains pays du Golfe et d'autres nationalités peuvent bénéficier d'un accès visa à l'arrivée. Consultez nos conseillers pour vérifier votre éligibilité exacte."
      requirements={[
        'Passeport valide (au moins 6 mois de validité restante)',
        'Photo numérique récente (format JPEG, fond blanc)',
        'Scan de la page principale du passeport',
        'Adresse email valide',
        'Carte de crédit internationale pour le paiement',
        'Réservation hôtelière ou adresse de séjour en Égypte',
      ]}
      steps={[
        { title: 'Remplissez le formulaire en ligne', text: 'Complétez vos informations personnelles et téléchargez les documents requis en quelques minutes.' },
        { title: 'Vérification de votre dossier', text: 'Nos experts contrôlent chaque document pour garantir sa conformité avec les exigences du gouvernement égyptien.' },
        { title: 'Soumission officielle', text: 'Votre demande est transmise directement au portail officiel d\'e-Visa égyptien.' },
        { title: 'Réception de l\'e-Visa', text: 'Vous recevez votre visa électronique par email sous 48h. Imprimez-le pour le présenter à l\'arrivée.' },
      ]}
      faqs={[
        { question: "Dois-je imprimer mon e-Visa Égypte ?", answer: "Oui, il est fortement recommandé d'imprimer votre e-Visa égyptien. Les agents des douanes à l'aéroport du Caire (ou autres aéroports d'entrée) vérifient votre visa physique ou numérique lors de l'entrée. Gardez-le avec votre passeport pendant tout votre séjour." },
        { question: "L'e-Visa Égypte est-il valable pour Charm el-Cheikh et Hurghada ?", answer: "Oui. L'e-Visa Égypte est valable pour l'ensemble du territoire égyptien, y compris les destinations touristiques comme Le Caire, Louxor, Assouan, Charm el-Cheikh, Hurghada et la péninsule du Sinaï (sous certaines conditions pour la zone de Taba)." },
        { question: "Quelle est la différence entre l'e-Visa simple et multiple ?", answer: "L'e-Visa Égypte à entrée simple vous permet d'entrer en Égypte une seule fois pour un séjour maximum de 30 jours. L'e-Visa à entrées multiples vous permet d'entrer plusieurs fois en Égypte pendant la période de validité de 90 jours, idéal si vous prévoyez de visiter d'autres pays de la région." },
        { question: "Puis-je obtenir un visa à l'arrivée à l'aéroport du Caire ?", answer: "Oui, les ressortissants de nombreux pays peuvent obtenir un visa à l'arrivée à l'aéroport du Caire contre paiement en USD. Cependant, les files d'attente peuvent être longues et les conditions incertaines. Obtenir un e-Visa en avance est beaucoup plus pratique et sécurisé." },
        { question: "L'e-Visa Égypte est-il renouvelable depuis l'Égypte ?", answer: "Oui, les titulaires d'un e-Visa peuvent demander une prolongation auprès du Bureau des Passeports et de l'Immigration en Égypte. Cependant, cette démarche n'est pas garantie et dépend des autorités égyptiennes. Nous vous conseillons de planifier votre séjour dans les limites autorisées." },
      ]}
    />
  );
}
