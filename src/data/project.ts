export const sourceCommit = '531419206ff3eb594441fb079d8691fec056738e';
export const sourceVersion = 'Gantt V2.23 · clone final vérifié le 18 décembre 2026 · commit 5314192';
export const sections = [
  { href: '/cadrage', title: 'Cadrage', eyebrow: '01 · Comprendre', text: 'Le besoin stratégique, les hypothèses et le périmètre de la décision.' },
  { href: '/recherche', title: 'Recherche', eyebrow: '02 · Vérifier', text: 'Ce que disent les sources documentaires et ce qu’il reste à valider auprès des foyers.' },
  { href: '/produit', title: 'Concept produit', eyebrow: '03 · Explorer', text: 'Inventaire, quantités et dates : une proposition de valeur encore à tester.' },
  { href: '/architecture', title: 'Banc technique', eyebrow: '04 · Démontrer', text: 'Le périmètre prévu pour une preuve de concept indépendante.' },
  { href: '/planning', title: 'Planning', eyebrow: '05 · Organiser', text: 'Gantt V2.23, 58 tâches et jalons conditionnels jusqu’en décembre 2027.' },
  { href: '/budget', title: 'Budget', eyebrow: '06 · Estimer', text: 'Scénario de composants interactif et demande de financement présentée séparément.' },
  { href: '/equipements', title: 'Composants', eyebrow: '07 · Comparer', text: 'Rôles, variantes et fourchettes fictives des plaquettes.' },
  { href: '/parties-prenantes', title: 'Parties prenantes', eyebrow: '08 · Aligner', text: 'Dix rôles fictifs, leurs attentes et les moments d’engagement.' },
  { href: '/risques', title: 'Risques', eyebrow: '09 · Maîtriser', text: 'Les sept risques du registre officiel, avec score et rôle responsable.' },
  { href: '/communication', title: 'Communication', eyebrow: '10 · Décider', text: 'Les supports préparés et le dossier de décision Go / No-Go.' },
];
export const components = [
  {
    "id": "esp32",
    "name": "Carte ESP32-S3 Wi-Fi/BLE",
    "group": "Calcul & connectivité",
    "role": "Carte de développement pour le banc de mesure et de transmission.",
    "low": 14,
    "high": 22,
    "qty": 2,
    "unit": "cartes",
    "optional": false,
    "stage": "Banc technique",
    "supplier": "NordCap IoT",
    "note": "Prix fictif hors port; inspiration technique ESP32."
  },
  {
    "id": "ds18b20",
    "name": "Sonde numérique DS18B20 inox étanche",
    "group": "Mesure",
    "role": "Mesure de température dans un démonstrateur indépendant.",
    "low": 5,
    "high": 9,
    "qty": 2,
    "unit": "sondes",
    "optional": false,
    "stage": "Banc technique",
    "supplier": "ThermoTrace",
    "note": "Fourchette fictive, non devis."
  },
  {
    "id": "pcb",
    "name": "PCB prototype, passifs & connecteurs",
    "group": "Électronique",
    "role": "Raccordement plus stable pour un montage de démonstration.",
    "low": 10,
    "high": 35,
    "qty": 1,
    "unit": "lot proto",
    "optional": false,
    "stage": "Banc technique",
    "supplier": "CircuLab Ouest",
    "note": "Coût dépend du circuit et de l’assemblage."
  },
  {
    "id": "camera",
    "name": "Module caméra grand-angle basse lumière",
    "group": "Inventaire assisté",
    "role": "Piste d’inventaire visuel avec correction utilisateur et protection de la vie privée.",
    "low": 18,
    "high": 45,
    "qty": 1,
    "unit": "module",
    "optional": true,
    "stage": "Concept produit",
    "supplier": "VisionFroid",
    "note": "Piste illustrative, aucune sélection produit."
  },
  {
    "id": "scanner",
    "name": "Lecteur de code-barres 2D compact",
    "group": "Inventaire assisté",
    "role": "Identification explicite de produits emballés, en complément ou alternative à l’image.",
    "low": 15,
    "high": 40,
    "qty": 1,
    "unit": "lecteur",
    "optional": true,
    "stage": "Concept produit",
    "supplier": "CodeBarre Armor",
    "note": "Interface USB/UART à confirmer."
  },
  {
    "id": "weight",
    "name": "Cellule de charge + HX711",
    "group": "Quantités restantes",
    "role": "Estimation de quantité sur des bacs dédiés, pas sur tout le contenu du réfrigérateur.",
    "low": 18,
    "high": 45,
    "qty": 1,
    "unit": "lot de test",
    "optional": true,
    "stage": "Concept produit",
    "supplier": "PèseBocal",
    "note": "Validation mécanique et dérive requises."
  },
  {
    "id": "sensors",
    "name": "Capteurs d’ouverture, humidité et température",
    "group": "Surveillance",
    "role": "Suivre l’ouverture de porte et les conditions ambiantes comme pistes produit.",
    "low": 8,
    "high": 25,
    "qty": 1,
    "unit": "lot",
    "optional": true,
    "stage": "Concept produit",
    "supplier": "FreshSense",
    "note": "Ne remplace pas des capteurs certifiés."
  },
  {
    "id": "display",
    "name": "Écran TFT/OLED, buzzer & LEDs",
    "group": "Interface locale",
    "role": "Retour local et indication d’alerte pour une démonstration.",
    "low": 8,
    "high": 25,
    "qty": 1,
    "unit": "lot",
    "optional": true,
    "stage": "Banc technique",
    "supplier": "PixelCuisine",
    "note": "Variantes d’écran à comparer."
  },
  {
    "id": "power",
    "name": "Alimentation isolée basse tension & protections",
    "group": "Alimentation",
    "role": "Alimenter le banc de test avec protections adaptées.",
    "low": 12,
    "high": 30,
    "qty": 1,
    "unit": "lot",
    "optional": false,
    "stage": "Banc technique",
    "supplier": "PowerSafe Électronique",
    "note": "Spécifications et conformité à vérifier."
  },
  {
    "id": "gateway",
    "name": "Passerelle Wi-Fi, boîtier et faisceau prototype",
    "group": "Intégration",
    "role": "Piste d’intégration sur plateforme existante à étudier après validations.",
    "low": 25,
    "high": 70,
    "qty": 1,
    "unit": "lot",
    "optional": true,
    "stage": "Concept produit",
    "supplier": "FroidLogix Connect",
    "note": "N’inclut pas la conception industrielle."
  }
];
export const stakeholders = [
  {
    "name": "Conseil d’administration",
    "role": "Décideur & sponsor financier",
    "expects": "Éléments fiables pour décider Go / No-Go.",
    "contributes": "Décisions D1 à D4 et autorisation explicite de toute phase suivante.",
    "fictive": true
  },
  {
    "name": "Direction générale",
    "role": "Arbitrage stratégique",
    "expects": "Alignement avec la stratégie et les ressources disponibles.",
    "contributes": "Priorités, arbitrages et sponsorisation.",
    "fictive": true
  },
  {
    "name": "Équipe projet",
    "role": "Cadrage & pilotage",
    "expects": "Objectifs, périmètre, méthode et responsabilités clairs.",
    "contributes": "Coordination, planning, budget, risques et dossier de décision.",
    "fictive": true
  },
  {
    "name": "R&D / bureau d’études",
    "role": "Expertise technique",
    "expects": "Contraintes identifiées tôt sur la plateforme existante.",
    "contributes": "Architecture, intégration et faisabilité technique.",
    "fictive": true
  },
  {
    "name": "Production & supply chain",
    "role": "Capacité industrielle",
    "expects": "Visibilité sur volumes, délais, qualité et approvisionnement.",
    "contributes": "Audit de fabricabilité, réparabilité et fournisseurs.",
    "fictive": true
  },
  {
    "name": "Marketing & commercial",
    "role": "Marché & positionnement",
    "expects": "Compréhension des usages, du prix et des canaux.",
    "contributes": "Segments, différenciation et modèle économique.",
    "fictive": true
  },
  {
    "name": "Juridique, DPO & cybersécurité",
    "role": "Maîtrise des exigences",
    "expects": "Données et exigences réglementaires anticipées.",
    "contributes": "Analyse préliminaire, protection des données et plan de conformité.",
    "fictive": true
  },
  {
    "name": "Foyers utilisateurs",
    "role": "Bénéficiaires & participants potentiels",
    "expects": "Une expérience utile, simple et digne de confiance.",
    "contributes": "Entretiens et tests avec consentement lorsqu’ils seront recrutés.",
    "fictive": true
  },
  {
    "name": "Distributeur électroménager",
    "role": "Canal & accompagnement",
    "expects": "Produit vendable, installable et supportable.",
    "contributes": "Retours sur vente, installation, réparabilité et service.",
    "fictive": true
  },
  {
    "name": "Laboratoire de conformité",
    "role": "Expertise et essais externes",
    "expects": "Périmètre d’essai, échantillons, calendrier et devis définis.",
    "contributes": "Qualification des essais et résultats de conformité.",
    "fictive": true
  }
];
export const roadmap = [
 {n:'01',title:'Cadrage',detail:'Alignement du problème et du périmètre.',gate:'Lancement'},
 {n:'02',title:'Recherche',detail:'Marché, concurrence et désirabilité.',gate:'D1 · Go conditionnel'},
 {n:'03',title:'Idéation & modèle économique',detail:'Concepts, proposition de valeur et marge.',gate:'D2 · viabilité'},
 {n:'04',title:'Faisabilité',detail:'Technique, industrie, sécurité et conformité.',gate:'D3 · faisabilité'},
 {n:'05',title:'Plan & décision',detail:'Consolidation et présentation au conseil.',gate:'D4 · Go / No-Go'},
];
