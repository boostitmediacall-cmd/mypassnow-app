import { VisaSeoPage } from '../components/VisaSeoPage';

export function EtaCanadaPage() {
  return (
    <VisaSeoPage
      productCode="ave-canada"
      flag="🇨🇦"
      country="Canada"
      visaType="AVE Canada"
      h1="AVE Canada (Autorisation de Voyage Électronique) — Demande en ligne 2024"
      heroSubtitle="Voyagez au Canada sans visa grâce à l'AVE. Valable 5 ans, entrées multiples. Obtenez votre autorisation en 24h."
      price="59 €"
      processingTime="24h"
      validity="5 ans / entrées multiples"
      stayDuration="6 mois"
      infoBoxes={[
        { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '5 ans / entrées multiples' },
        { label: 'Délai de traitement', value: 'Sous 24h' },
      ]}
      description="L'Autorisation de Voyage Électronique (AVE), ou eTA en anglais, est un document de voyage obligatoire pour les ressortissants des pays exemptés de visa souhaitant se rendre au Canada par avion. Valable 5 ans avec des entrées multiples, elle est liée électroniquement à votre passeport. MyPassNow simplifie chaque étape de votre demande d'AVE Canada pour que vous puissiez voyager l'esprit tranquille."
      whoNeedsIt="L'AVE Canada est requise pour les citoyens de la majorité des pays européens (France, Belgique, Suisse, etc.), ainsi que pour de nombreux autres pays exemptés de visa. Elle est nécessaire pour les voyages en avion — tourisme, visite de proches, affaires ou transit. Les citoyens canadiens et les titulaires d'une carte de résident permanent canadien n'ont pas besoin d'une AVE."
      requirements={[
        'Passeport biométrique valide (au moins 6 mois de validité restante)',
        'Adresse email valide pour recevoir votre AVE',
        'Carte de crédit ou de débit pour le paiement',
        'Numéro de vol si disponible',
        'Adresse de résidence permanente',
      ]}
      steps={[
        { title: 'Remplissez le formulaire sécurisé', text: 'Complétez vos informations personnelles et de passeport en quelques minutes.' },
        { title: 'Vérification experte', text: 'Notre équipe d\'experts vérifie votre dossier pour garantir une soumission sans erreur.' },
        { title: 'Soumission à IRCC', text: 'Votre demande est transmise au gouvernement canadien (Immigration, Réfugiés et Citoyenneté Canada).' },
        { title: 'Réception de l\'AVE', text: 'Votre AVE est liée à votre passeport et vous recevez la confirmation par email sous 24h.' },
      ]}
      faqs={[
        { question: "Quelle est la durée de séjour autorisée avec l'AVE Canada ?", answer: "Avec une AVE, vous pouvez séjourner au Canada jusqu'à 6 mois par entrée. La durée exacte est déterminée par l'agent des services frontaliers à votre arrivée." },
        { question: "L'AVE est-elle nécessaire pour traverser le Canada en transit ?", answer: "Oui, même en transit par un aéroport canadien, vous avez besoin d'une AVE valide. Elle est obligatoire pour tout voyage par avion à destination ou en transit par le Canada." },
        { question: "Puis-je travailler ou étudier au Canada avec une AVE ?", answer: "Non. L'AVE autorise uniquement les séjours touristiques, les visites familiales, les voyages d'affaires courts et les transits. Pour travailler ou étudier au Canada, vous devez obtenir un permis de travail ou d'études." },
        { question: "Mon AVE est-elle valable si je change de passeport ?", answer: "Non. L'AVE est liée à votre passeport. Si vous renouvelez votre passeport, vous devrez demander une nouvelle AVE avant votre prochain voyage au Canada." },
        { question: "Que faire si ma demande d'AVE est refusée ?", answer: "En cas de refus, vous pouvez contacter Immigration Canada pour connaître les raisons du refus. Selon votre situation, vous devrez peut-être demander un visa de visiteur traditionnel. Notre équipe vous accompagne dans ce processus." },
      ]}
    />
  );
}
