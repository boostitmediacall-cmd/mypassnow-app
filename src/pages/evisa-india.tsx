import { VisaSeoPage } from '../components/VisaSeoPage';

export function EvisaIndiaPage() {
  return (
    <VisaSeoPage
      productCode="evisa-india"
      flag="🇮🇳"
      country="Inde"
      visaType="e-Visa Inde"
      h1="e-Visa Inde — Visa Électronique Indien en Ligne 2024"
      heroSubtitle="Explorez l'Inde — Taj Mahal, Rajasthan, Kerala — avec votre e-Visa obtenu en ligne. Simple, rapide et sécurisé avec MyPassNow."
      price="69 €"
      processingTime="48h"
      validity="60 ou 365 jours selon le type"
      stayDuration="30, 60 ou 90 jours"
      infoBoxes={[
        { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '60 jours (tourisme) / 365 jours (affaires)' },
        { label: 'Délai de traitement', value: 'Sous 48h' },
      ]}
      description="L'e-Visa indien (eTV — Electronic Travel Authorization) est le système de visa en ligne officiel de l'Inde pour les visiteurs étrangers. Il existe en plusieurs catégories : e-Tourist Visa (eTourist), e-Business Visa et e-Medical Visa. Le plus courant, l'e-Tourist Visa, permet deux entrées pour un séjour de 30 jours par visite (ou jusqu'à 90 jours selon la nationalité). MyPassNow prend en charge l'intégralité de votre demande pour simplifier votre voyage vers l'Inde."
      whoNeedsIt="L'e-Visa indien est disponible pour les ressortissants de plus de 160 pays éligibles, dont la France, la Belgique, la Suisse et la grande majorité des pays européens. Il est valable pour l'entrée par les aéroports et ports maritimes désignés. Certaines nationalités ne sont pas éligibles à l'e-Visa et doivent passer par l'ambassade."
      requirements={[
        'Passeport valide (au moins 6 mois de validité après votre date d\'arrivée prévue)',
        'Photo numérique couleur récente (fond blanc, format JPEG)',
        'Page principale du passeport (scan numérique)',
        'Adresse email valide',
        'Carte de débit ou de crédit internationale',
        'Itinéraire de voyage et adresse d\'hébergement en Inde',
      ]}
      steps={[
        { title: 'Complétez le formulaire MyPassNow', text: 'Renseignez vos informations personnelles, téléchargez votre photo et votre passeport numérisé.' },
        { title: 'Vérification experte du dossier', text: 'Notre équipe contrôle chaque document pour garantir la conformité avec les exigences strictes du gouvernement indien.' },
        { title: 'Soumission sur le portail officiel', text: 'Votre demande est soumise directement au système e-Visa du Bureau de l\'Immigration indien.' },
        { title: 'Réception de l\'ETA indienne', text: 'Vous recevez votre Electronic Travel Authorization (ETA) approuvée par email sous 48h. Imprimez-la pour l\'aéroport.' },
      ]}
      faqs={[
        { question: "Combien d'entrées l'e-Visa indien autorise-t-il ?", answer: "L'e-Tourist Visa pour l'Inde autorise généralement 2 entrées sur sa période de validité. L'e-Business Visa permet des entrées multiples sur 365 jours. La durée de séjour par visite varie selon la nationalité (généralement 30 jours pour les citoyens français, ou jusqu'à 90 jours pour certaines nationalités)." },
        { question: "Puis-je entrer en Inde par n'importe quel aéroport avec l'e-Visa ?", answer: "Non. L'e-Visa indien est valable uniquement pour les entrées par les aéroports et ports désignés (Delhi, Mumbai, Chennai, Kolkata, Bengaluru, Hyderabad et plusieurs autres). L'entrée par voie terrestre n'est généralement pas autorisée avec un e-Visa." },
        { question: "Puis-je visiter des zones protégées ou des régions militaires avec l'e-Visa ?", answer: "Non. L'e-Visa ne permet pas l'accès aux zones protégées (comme certaines régions de l'Arunachal Pradesh, du Sikkim ou des Îles Andaman et Nicobar) qui nécessitent un Permis de Zone Protégée (PAP) ou un Permis de Zone Restreinte (RAP) supplémentaire." },
        { question: "Combien de temps à l'avance dois-je demander l'e-Visa Inde ?", answer: "Nous recommandons de faire votre demande d'e-Visa au moins 4 à 5 jours ouvrables avant votre voyage. Le traitement prend généralement 48 à 72 heures, mais des délais supplémentaires sont possibles. Ne réservez pas vos billets d'avion avant d'avoir reçu votre e-Visa approuvé." },
        { question: "L'e-Visa Inde est-il renouvelable depuis l'Inde ?", answer: "Non. L'e-Visa ne peut pas être prolongé ou renouvelé depuis l'Inde. Si vous souhaitez rester plus longtemps, vous devez quitter l'Inde et faire une nouvelle demande, ou obtenir un visa traditionnel avant votre départ depuis votre pays de résidence." },
      ]}
    />
  );
}
