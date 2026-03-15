import { VisaSeoPage } from '../components/VisaSeoPage';

export function EvisaTurkeyPage() {
  return (
    <VisaSeoPage
      productCode="evisa-turkey"
      flag="🇹🇷"
      country="Turquie"
      visaType="e-Visa Turquie"
      h1="e-Visa Turquie — Visa Électronique en Ligne 2024"
      heroSubtitle="Obtenez votre e-Visa pour la Turquie simplement depuis chez vous. Idéal pour Istanbul, Cappadoce et Antalya. Traitement sous 24h."
      price="59 €"
      processingTime="24h"
      validity="180 jours"
      stayDuration="30 ou 90 jours"
      infoBoxes={[
        { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '180 jours à compter de la délivrance' },
        { label: 'Délai de traitement', value: 'Sous 24h' },
      ]}
      description="L'e-Visa Turquie est le visa électronique officiel pour visiter la République de Turquie. Simple à obtenir en ligne, il remplace la vignette visa apposée dans les passeports. Il est valable pour un ou plusieurs séjours selon votre nationalité, pour des durées de 30 à 90 jours. MyPassNow simplifie la procédure pour vous garantir un visa conforme et une entrée sans problème en Turquie."
      whoNeedsIt="Les ressortissants de nombreux pays, dont la France, la Belgique, la Suisse et d'autres pays européens, doivent obtenir un e-Visa avant de se rendre en Turquie. L'e-Visa est valable pour le tourisme, les visites culturelles, les affaires et certains types de transit. Les voyageurs qui ne sont pas éligibles à l'e-Visa devront demander un visa consulaire traditionnel."
      requirements={[
        'Passeport valide (au moins 6 mois de validité après la date d\'entrée prévue)',
        'Adresse email valide pour recevoir le visa',
        'Carte de crédit internationale (Visa, Mastercard)',
        'Réservation d\'hôtel ou adresse de résidence en Turquie',
        'Billet d\'avion aller-retour ou itinéraire de voyage',
      ]}
      steps={[
        { title: 'Remplissez le formulaire sécurisé', text: 'Complétez vos informations personnelles et votre itinéraire de voyage en quelques minutes.' },
        { title: 'Contrôle de votre dossier', text: 'Nos conseillers vérifient votre demande pour éviter toute erreur pouvant entraîner un refus.' },
        { title: 'Soumission au gouvernement turc', text: 'Votre demande est transmise directement au système officiel d\'e-Visa de la République de Turquie.' },
        { title: 'Réception de votre e-Visa', text: 'Vous recevez votre e-Visa par email sous 24h. Imprimez-le et présentez-le à l\'aéroport.' },
      ]}
      faqs={[
        { question: "Combien de temps puis-je rester en Turquie avec l'e-Visa ?", answer: "Pour les citoyens français et de la plupart des pays de l'UE, l'e-Visa Turquie permet un séjour de 30 jours par entrée, pour un maximum de 90 jours sur une période de 180 jours. Certaines nationalités peuvent bénéficier de séjours plus longs. Vérifiez votre cas spécifique avec nos conseillers." },
        { question: "Dois-je imprimer mon e-Visa ou suffit-il sur mon téléphone ?", answer: "Il est fortement recommandé d'imprimer votre e-Visa Turquie. Bien que de nombreux aéroports acceptent les versions numériques, une copie papier garantit votre embarquement sans problème. Conservez-le avec votre passeport pendant tout le voyage." },
        { question: "L'e-Visa Turquie est-il valable pour entrer depuis n'importe quel point d'entrée ?", answer: "Oui, l'e-Visa turc est valable pour tous les points d'entrée désignés : aéroports, ports maritimes et postes frontières terrestres listés sur le document. Vérifiez la liste des points d'entrée autorisés sur votre e-Visa." },
        { question: "Puis-je travailler en Turquie avec un e-Visa ?", answer: "Non. L'e-Visa Turquie est réservé au tourisme, aux visites privées et aux voyages d'affaires courts. Pour travailler en Turquie, vous devez obtenir un permis de travail et un visa de travail auprès des autorités turques compétentes." },
        { question: "Que se passe-t-il si je dépasse la durée autorisée en Turquie ?", answer: "Dépasser la durée de séjour autorisée (overstay) en Turquie entraîne des amendes, une interdiction de territoire temporaire et des complications pour vos futurs voyages. En cas de problème pendant votre séjour, contactez notre équipe d'assistance." },
      ]}
    />
  );
}
