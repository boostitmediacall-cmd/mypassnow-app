import { VisaSeoPage } from '../components/VisaSeoPage';

export function EtaNewZealandPage() {
  return (
    <VisaSeoPage
      productCode="nzeta"
      flag="🇳🇿"
      country="Nouvelle-Zélande"
      visaType="NZeTA"
      h1="NZeTA Nouvelle-Zélande — Autorisation Électronique de Voyage 2024"
      heroSubtitle="La NZeTA est obligatoire pour visiter la Nouvelle-Zélande sans visa. Valable 2 ans, entrées multiples. Demandez la vôtre dès maintenant."
      price="59 €"
      processingTime="48h"
      validity="2 ans / entrées multiples"
      stayDuration="3 mois"
      infoBoxes={[
        { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '2 ans / entrées multiples' },
        { label: 'Délai de traitement', value: 'Sous 48h' },
      ]}
      description="La NZeTA (New Zealand Electronic Travel Authority) est une autorisation de voyage électronique obligatoire pour les ressortissants des pays exemptés de visa souhaitant se rendre en Nouvelle-Zélande. Valable 2 ans à compter de son approbation, elle est liée à votre passeport et permet des entrées multiples pour des séjours de 3 mois maximum. MyPassNow vous accompagne pour que votre demande soit parfaite du premier coup."
      whoNeedsIt="La NZeTA est requise pour les citoyens de la plupart des pays européens, dont la France, la Belgique, la Suisse, et de nombreuses autres nationalités exemptées de visa néo-zélandais. Elle est obligatoire pour les voyages par avion ou bateau de croisière. En plus de la NZeTA, une taxe IVL (International Visitor Conservation and Tourism Levy) est également obligatoire pour la majorité des visiteurs."
      requirements={[
        'Passeport biométrique valide (6 mois de validité minimum recommandés)',
        'Adresse email valide',
        'Carte de crédit ou de débit pour le paiement',
        'Numéro de téléphone mobile',
        'Déclaration de santé et d\'antécédents judiciaires',
      ]}
      steps={[
        { title: 'Complétez le formulaire en ligne', text: 'Renseignez vos informations personnelles, vos antécédents de santé et vos détails de passeport.' },
        { title: 'Vérification par nos experts', text: 'Notre équipe vérifie votre dossier pour s\'assurer qu\'il est complet et conforme aux exigences d\'Immigration New Zealand.' },
        { title: 'Soumission officielle', text: 'Votre demande est transmise directement au gouvernement néo-zélandais.' },
        { title: 'Réception de la NZeTA', text: 'Votre autorisation est liée à votre passeport et vous recevez la confirmation par email sous 48h.' },
      ]}
      faqs={[
        { question: "Qu'est-ce que la taxe IVL incluse dans la NZeTA ?", answer: "La taxe IVL (International Visitor Conservation and Tourism Levy) est une contribution obligatoire de 35 NZD (environ 20 €) prélevée lors de la demande de NZeTA. Elle est destinée à financer la protection de l'environnement naturel néo-zélandais. MyPassNow inclut cette taxe dans le processus de demande." },
        { question: "Puis-je voyager en Nouvelle-Zélande avec une NZeTA depuis l'Australie ?", answer: "Oui, la NZeTA est valable pour tous les voyages vers la Nouvelle-Zélande, y compris depuis l'Australie. Cependant, si vous résidez légalement en Australie, vous pouvez peut-être bénéficier d'exemptions. Contactez nos conseillers pour des informations personnalisées." },
        { question: "La NZeTA autorise-t-elle le travail en Nouvelle-Zélande ?", answer: "Non. La NZeTA est strictement réservée aux séjours touristiques, aux visites familiales, aux voyages d'affaires et aux transits. Pour travailler en Nouvelle-Zélande, vous devez obtenir un permis de travail ou un visa spécifique." },
        { question: "Combien de temps à l'avance dois-je demander la NZeTA ?", answer: "Nous recommandons de soumettre votre demande de NZeTA au minimum 72 heures avant votre départ. En pratique, nos dossiers sont traités sous 24 à 48 heures, mais prévoyez une marge de sécurité." },
        { question: "La NZeTA est-elle valable pour le Samoa et d'autres îles du Pacifique ?", answer: "Non, la NZeTA est uniquement valable pour l'entrée en Nouvelle-Zélande (y compris les îles Tokelau, les Îles Cook et Niue qui font partie du Royaume de Nouvelle-Zélande). Pour les autres destinations du Pacifique, des visas séparés sont nécessaires." },
      ]}
    />
  );
}
