import { VisaSeoPage } from '../components/VisaSeoPage';

export function EtaUkPage() {
  return (
    <VisaSeoPage
      productCode="eta-uk"
      flag="🇬🇧"
      country="Royaume-Uni"
      visaType="ETA UK"
      h1="ETA Royaume-Uni — Autorisation Électronique de Voyage 2024"
      heroSubtitle="L'ETA UK est désormais obligatoire pour visiter l'Angleterre, l'Écosse, le Pays de Galles et l'Irlande du Nord. Obtenez la vôtre rapidement."
      price="69 €"
      processingTime="24h"
      validity="2 ans / entrées multiples"
      stayDuration="6 mois"
      infoBoxes={[
        { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '2 ans / entrées multiples' },
        { label: 'Délai de traitement', value: 'Sous 24h' },
      ]}
      description="Depuis 2024, le Royaume-Uni exige une Autorisation Électronique de Voyage (ETA) pour les ressortissants des pays qui n'ont pas besoin de visa pour visiter le Royaume-Uni. L'ETA UK est liée électroniquement à votre passeport et est valable 2 ans avec des entrées multiples, pour des séjours jusqu'à 6 mois. MyPassNow vous aide à obtenir votre ETA rapidement et sans erreur."
      whoNeedsIt="L'ETA UK est requise pour les citoyens de l'UE (dont les Français, Belges, Suisses), ainsi que de nombreux autres pays exemptés de visa. Elle est obligatoire pour tout voyage touristique, professionnel ou en transit au Royaume-Uni. Les citoyens britanniques et les titulaires d'un visa UK ou d'un droit de résidence au Royaume-Uni n'ont pas besoin d'une ETA."
      requirements={[
        'Passeport biométrique valide (au moins 6 mois de validité)',
        'Adresse email pour recevoir la confirmation',
        'Carte de paiement (Visa, Mastercard, American Express)',
        'Numéro de téléphone mobile',
        'Adresse de résidence permanente',
      ]}
      steps={[
        { title: 'Complétez le formulaire en ligne', text: 'Renseignez vos informations personnelles et de passeport en moins de 10 minutes.' },
        { title: 'Vérification par nos conseillers', text: 'Notre équipe vérifie votre dossier pour s\'assurer qu\'il respecte toutes les exigences du Home Office britannique.' },
        { title: 'Soumission auprès du gouvernement UK', text: 'Votre demande est soumise directement au système officiel UK Visas and Immigration.' },
        { title: 'Réception de votre ETA', text: 'Votre ETA est liée à votre passeport et vous recevez la confirmation par email sous 24h.' },
      ]}
      faqs={[
        { question: "À partir de quand l'ETA UK est-elle obligatoire pour les Français ?", answer: "L'ETA UK est désormais obligatoire pour les ressortissants français depuis 2024. Tout voyage au Royaume-Uni par voie aérienne ou maritime nécessite une ETA valide." },
        { question: "Puis-je utiliser l'ETA UK pour une escale à Londres ?", answer: "Oui, l'ETA UK est requise même pour une escale ou un transit dans un aéroport britannique (Heathrow, Gatwick, Manchester, etc.), à moins de bénéficier d'un visa de transit aéroportuaire." },
        { question: "L'ETA UK remplace-t-elle le visa ?", answer: "L'ETA UK n'est pas un visa — c'est une pré-autorisation électronique pour les ressortissants non soumis à l'obligation de visa. Si votre nationalité requiert un visa pour le Royaume-Uni, vous devez demander un visa traditionnel à l'ambassade." },
        { question: "Combien de temps puis-je rester au Royaume-Uni avec une ETA ?", answer: "Avec une ETA UK, vous pouvez séjourner jusqu'à 6 mois par visite. La validité totale de l'ETA est de 2 ans avec des entrées multiples." },
        { question: "Que faire si mon passeport expire avant ma date de retour ?", answer: "Votre passeport doit rester valide pendant toute la durée de votre séjour au Royaume-Uni. Il est recommandé d'avoir au moins 6 mois de validité restante. Si votre passeport expire, renouvelez-le avant de voyager et demandez une nouvelle ETA." },
      ]}
    />
  );
}
