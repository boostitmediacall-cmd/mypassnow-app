import { VisaSeoPage } from '../components/VisaSeoPage';

export function EstaUsaPage() {
  return (
    <VisaSeoPage
      productCode="esta"
      flag="🇺🇸"
      country="États-Unis"
      visaType="ESTA"
      h1="ESTA États-Unis — Demande en ligne officielle 2024"
      heroSubtitle="Obtenez votre autorisation de voyage électronique pour les États-Unis en moins de 10 minutes. Valable 2 ans, entrées multiples."
      price="79 €"
      processingTime="24h"
      validity="2 ans / entrées multiples"
      stayDuration="90 jours"
      infoBoxes={[
        { label: 'Frais de traitement', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '2 ans / entrées multiples' },
        { label: 'Délai de traitement', value: 'Sous 24h' },
      ]}
      description="L'ESTA (Electronic System for Travel Authorization) est une autorisation de voyage obligatoire pour tous les ressortissants des pays membres du Programme d'exemption de visa (VWP) souhaitant se rendre aux États-Unis. Elle est indispensable pour les séjours touristiques, professionnels ou en transit de moins de 90 jours. MyPassNow vous accompagne pas à pas pour que votre dossier soit complet et conforme aux exigences du Department of Homeland Security américain."
      whoNeedsIt="L'ESTA est obligatoire pour tout citoyen d'un pays éligible au Visa Waiver Program — dont la France, la Belgique, le Canada, la Suisse et la majorité des pays de l'UE — souhaitant voyager aux États-Unis par voie aérienne ou maritime pour un séjour inférieur à 90 jours (tourisme, affaires, transit). Si vous avez déjà voyagé en Iran, Irak, Syrie, Libye, Corée du Nord, Cuba, Somalie, Soudan, Yémen ou Vénézuela depuis 2011, vous devrez demander un visa classique."
      requirements={[
        'Passeport biométrique en cours de validité (au moins 6 mois après la date de retour)',
        'Adresse email valide',
        'Carte de crédit ou de débit pour le règlement',
        'Itinéraire de voyage (vol, hébergement)',
        'Numéro de téléphone portable',
      ]}
      steps={[
        { title: 'Remplissez le formulaire en ligne', text: 'Saisissez vos informations personnelles, votre passeport et votre itinéraire en moins de 10 minutes.' },
        { title: 'Vérification par nos experts', text: 'Notre équipe contrôle chaque dossier pour s\'assurer qu\'il est complet et conforme avant soumission.' },
        { title: 'Soumission officielle', text: 'Votre demande est transmise au système ESTA du Département de la Sécurité Intérieure américain.' },
        { title: 'Réception de votre ESTA', text: 'Vous recevez votre autorisation approuvée par email sous 24h. Conservez-la pour l\'embarquement.' },
      ]}
      faqs={[
        { question: "Combien de temps est valable l'ESTA ?", answer: "L'ESTA est valable 2 ans à compter de la date d'approbation, ou jusqu'à l'expiration de votre passeport si celle-ci survient avant. Durant cette période, vous pouvez effectuer autant d'entrées aux États-Unis que vous le souhaitez, pour des séjours de 90 jours maximum chacun." },
        { question: "L'ESTA me garantit-elle l'entrée aux États-Unis ?", answer: "L'ESTA est une pré-autorisation de voyage, et non un visa. Elle vous autorise à embarquer à bord d'un avion à destination des États-Unis, mais la décision finale d'admission appartient aux agents de l'US Customs and Border Protection à votre arrivée." },
        { question: "Puis-je travailler aux États-Unis avec une ESTA ?", answer: "Non. L'ESTA est réservée aux séjours touristiques, aux voyages d'affaires (réunions, conférences, sans emploi rémunéré sur place) et aux transits. Pour travailler aux États-Unis, vous devez obtenir un visa de travail approprié." },
        { question: "Que se passe-t-il si mon ESTA est refusée ?", answer: "En cas de refus, vous devrez soumettre une demande de visa classique auprès de l'ambassade ou du consulat américain. MyPassNow vous informe du statut de votre demande et vous guide vers les prochaines étapes en cas de refus." },
        { question: "Combien de temps à l'avance dois-je faire ma demande ?", answer: "Nous recommandons de faire votre demande d'ESTA au moins 72 heures avant votre départ, bien que la plupart des demandes soient approuvées en quelques heures. Ne partez jamais sans avoir reçu votre autorisation." },
      ]}
    />
  );
}
