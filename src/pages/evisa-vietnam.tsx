import { VisaSeoPage } from '../components/VisaSeoPage';

export function EvisaVietnamPage() {
  return (
    <VisaSeoPage
      productCode="evisa-vietnam"
      flag="🇻🇳"
      country="Vietnam"
      visaType="e-Visa Vietnam"
      h1="e-Visa Vietnam — Visa Électronique pour Hanoï et Ho Chi Minh-Ville 2024"
      heroSubtitle="Explorez Hanoï, la Baie d'Halong et Hội An avec votre e-Visa vietnamien. Entrées multiples, séjour 90 jours, validité 90 jours."
      price="59 €"
      processingTime="48h"
      validity="90 jours"
      stayDuration="90 jours"
      infoBoxes={[
        { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '90 jours / entrées multiples' },
        { label: 'Délai de traitement', value: 'Sous 48h' },
      ]}
      description="L'e-Visa Vietnam est le visa électronique officiel permettant aux ressortissants étrangers de visiter le Vietnam sans avoir à se rendre au consulat. Depuis 2023, le gouvernement vietnamien a étendu l'e-Visa à entrées multiples avec une validité de 90 jours, ce qui facilite considérablement les voyages dans ce pays d'Asie du Sud-Est. MyPassNow vous accompagne pour obtenir votre e-Visa rapidement et en toute sécurité."
      whoNeedsIt="L'e-Visa Vietnam est disponible pour les ressortissants de plus de 80 pays éligibles, dont la France, la Belgique, la Suisse, et la majorité des pays de l'UE. Il est valable pour les séjours touristiques, les voyages d'affaires et les visites familiales. Les ressortissants de pays bénéficiant d'une exemption de visa (comme certains pays de l'ASEAN) n'ont pas besoin d'e-Visa."
      requirements={[
        'Passeport valide (au moins 6 mois de validité après votre date de retour)',
        'Photo numérique récente (fond blanc, format JPEG)',
        'Scan de la page principale du passeport',
        'Adresse email valide',
        'Carte de crédit internationale',
        'Point d\'entrée et de sortie prévu (aéroport ou port)',
      ]}
      steps={[
        { title: 'Remplissez le formulaire en ligne', text: 'Saisissez vos informations personnelles, téléchargez votre photo et votre passeport numérisé.' },
        { title: 'Contrôle par nos experts', text: 'Notre équipe vérifie chaque document pour s\'assurer que votre dossier est complet et conforme aux exigences du gouvernement vietnamien.' },
        { title: 'Soumission officielle', text: 'Votre demande est transmise directement au portail officiel d\'immigration du Vietnam.' },
        { title: 'Réception de l\'e-Visa', text: 'Vous recevez votre e-Visa approuvé par email sous 48h. Imprimez-le et présentez-le à l\'arrivée.' },
      ]}
      faqs={[
        { question: "L'e-Visa Vietnam est-il valable pour toutes les destinations du pays ?", answer: "Oui, l'e-Visa Vietnam est valable sur l'ensemble du territoire vietnamien, y compris Hanoï, Ho Chi Minh-Ville, Da Nang, Hội An, la Baie d'Halong, Hué, Nha Trang, Phú Quốc et toutes les autres destinations touristiques." },
        { question: "Puis-je entrer au Vietnam par voie terrestre avec un e-Visa ?", answer: "Oui, depuis 2023, l'e-Visa Vietnam est valable pour les entrées par voie aérienne, maritime et terrestre (aux postes frontières désignés avec le Cambodge, le Laos et la Chine). Vérifiez la liste des points d'entrée autorisés sur votre e-Visa." },
        { question: "L'e-Visa Vietnam permet-il de faire du travail en ligne (nomade numérique) ?", answer: "L'e-Visa Vietnam est destiné au tourisme et aux voyages d'affaires courts. Bien que de nombreux nomades numériques visitent le Vietnam, il n'existe pas encore de visa spécifique pour ce statut. Travailler pour des employeurs locaux nécessite un permis de travail." },
        { question: "Quelle est la durée de traitement de l'e-Visa Vietnam ?", answer: "En règle générale, l'e-Visa Vietnam est traité en 3 jours ouvrables. Avec MyPassNow, nous soumettons votre dossier immédiatement après vérification et vous tenons informé en temps réel. Prévoyez au moins une semaine avant votre départ." },
        { question: "Puis-je prolonger mon e-Visa depuis le Vietnam ?", answer: "La prolongation de l'e-Visa au Vietnam n'est pas disponible directement. Vous pouvez, dans certains cas, effectuer un changement de type de visa auprès des autorités d'immigration locales. Pour des séjours supérieurs à 90 jours, une sortie puis ré-entrée ou une demande de visa long séjour est nécessaire." },
      ]}
    />
  );
}
