import { VisaSeoPage } from '../components/VisaSeoPage';

export function EtaSouthKoreaPage() {
  return (
    <VisaSeoPage
      productCode="korea-eta"
      flag="🇰🇷"
      country="Corée du Sud"
      visaType="K-ETA"
      h1="K-ETA Corée du Sud — Autorisation Électronique de Voyage 2024"
      heroSubtitle="Visitez Séoul et la Corée du Sud avec la K-ETA. Autorisation en ligne simple, rapide et sécurisée. Valable 3 ans."
      price="59 €"
      processingTime="48h"
      validity="3 ans / entrées multiples"
      stayDuration="30 jours"
      infoBoxes={[
        { label: 'Frais gouvernementaux', value: 'Inclus dans notre tarif' },
        { label: 'Validité', value: '3 ans / entrées multiples' },
        { label: 'Délai de traitement', value: 'Sous 48h' },
      ]}
      description="La K-ETA (Korea Electronic Travel Authorization) est une autorisation de voyage électronique obligatoire pour les visiteurs étrangers exemptés de visa souhaitant entrer en Corée du Sud. Valable 3 ans avec des entrées multiples, elle permet des séjours touristiques, professionnels ou en transit jusqu'à 30 jours. MyPassNow vous aide à constituer un dossier K-ETA complet et conforme pour votre aventure coréenne."
      whoNeedsIt="La K-ETA est requise pour les citoyens de nombreux pays, dont la France, la Belgique, la Suisse et d'autres pays de l'UE, souhaitant entrer en Corée du Sud sans visa pour un court séjour. Attention : certaines périodes d'exemption temporaire peuvent s'appliquer — consultez nos conseillers pour connaître votre situation exacte."
      requirements={[
        'Passeport valide (au moins 6 mois de validité restante)',
        'Photo d\'identité numérique récente (fond blanc)',
        'Adresse email valide',
        'Carte de crédit ou de débit',
        'Numéro de téléphone mobile',
        'Adresse de logement en Corée du Sud',
      ]}
      steps={[
        { title: 'Remplissez le formulaire en ligne', text: 'Complétez vos informations personnelles, téléchargez votre photo et fournissez les détails de votre voyage.' },
        { title: 'Vérification du dossier', text: 'Nos experts contrôlent votre dossier pour garantir sa conformité avec les exigences du gouvernement coréen.' },
        { title: 'Soumission officielle', text: 'Votre demande est transmise au Korea Immigration Service.' },
        { title: 'Réception de la K-ETA', text: 'Vous recevez votre K-ETA approuvée par email sous 48h, liée à votre passeport.' },
      ]}
      faqs={[
        { question: "La K-ETA est-elle obligatoire pour tous les Européens ?", answer: "La K-ETA est généralement requise pour les ressortissants européens. Cependant, le gouvernement coréen a instauré des périodes d'exemption temporaires pour certaines nationalités. Contactez nos conseillers pour vérifier votre situation actuelle avant de voyager." },
        { question: "Puis-je visiter Jeju-do (île de Jeju) avec la K-ETA ?", answer: "L'île de Jeju bénéficiait d'un régime d'exemption de visa spécial, mais avec la K-ETA, il est recommandé de vérifier les règles actuelles. Nos conseillers peuvent vous informer sur les spécificités de votre destination coréenne." },
        { question: "Combien de temps puis-je rester en Corée du Sud avec la K-ETA ?", answer: "La K-ETA autorise un séjour maximum de 30 jours par visite. Pour des séjours plus longs ou pour travailler/étudier, vous devrez obtenir un visa coréen approprié." },
        { question: "Puis-je renouveler ma K-ETA depuis la Corée du Sud ?", answer: "Non. Si vous souhaitez rester plus longtemps que la durée autorisée, vous devez quitter le pays et obtenir le visa approprié avant de revenir. Ne dépassez jamais la durée de séjour autorisée pour éviter des sanctions." },
        { question: "Quelle photo est requise pour la K-ETA ?", answer: "Vous devez fournir une photo numérique récente (prise dans les 6 derniers mois), sur fond blanc, sans lunettes, avec votre visage centré et bien éclairé. MyPassNow vous guide sur les spécifications exactes lors de votre demande." },
      ]}
    />
  );
}
