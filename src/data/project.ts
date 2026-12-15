export const sections = [
  { href: '/cadrage', title: 'Cadrage', eyebrow: '01 · Comprendre', text: 'Le besoin stratégique, les hypothèses et le périmètre de l’étude.' },
  { href: '/recherche', title: 'Recherche', eyebrow: '02 · Vérifier', text: 'Marché, concurrence, usages et preuves à réunir.' },
  { href: '/produit', title: 'Concept produit', eyebrow: '03 · Explorer', text: 'Pistes de fonctionnalités à confronter aux besoins.' },
  { href: '/architecture', title: 'Banc technique', eyebrow: '04 · Démontrer', text: 'Un essai indépendant de mesure, transmission et alerte.' },
  { href: '/planning', title: 'Planning', eyebrow: '05 · Organiser', text: 'Phases et jalons, en attente du Gantt final.' },
  { href: '/budget', title: 'Budget', eyebrow: '06 · Estimer', text: 'Composer une estimation indicative avec les options.' },
  { href: '/equipements', title: 'Composants', eyebrow: '07 · Comparer', text: 'Rôles, variantes et fourchettes fictives des plaquettes.' },
  { href: '/parties-prenantes', title: 'Parties prenantes', eyebrow: '08 · Aligner', text: 'Acteurs, attentes et contribution au Go/No-Go.' },
  { href: '/risques', title: 'Risques', eyebrow: '09 · Maîtriser', text: 'Risques majeurs et réponses à préparer.' },
  { href: '/communication', title: 'Communication', eyebrow: '10 · Décider', text: 'Synthèse équipe et dossier exécutif.' },
];

export const components = [
  { id:'esp32', name:'Carte ESP32-S3 Wi-Fi/BLE', group:'Calcul & connectivité', role:'Carte de développement pour le banc de mesure et de transmission.', low:14, high:22, qty:2, unit:'cartes', optional:false, stage:'Banc technique', supplier:'NordCap IoT', note:'Pour une série, une carte dédiée et qualifiée serait à étudier.' },
  { id:'ds18b20', name:'Sonde numérique DS18B20', group:'Mesure', role:'Mesure de température dans le démonstrateur indépendant.', low:5, high:9, qty:2, unit:'sondes', optional:false, stage:'Banc technique', supplier:'ThermoTrace', note:'Précision, montage et étalonnage à vérifier.' },
  { id:'pcb', name:'PCB, passifs & connecteurs', group:'Électronique', role:'Raccordement plus stable pour un montage de démonstration.', low:10, high:35, qty:1, unit:'lot', optional:false, stage:'Banc technique', supplier:'CircuLab Ouest', note:'Coût dépendant du circuit et de l’assemblage.' },
  { id:'camera', name:'Module caméra grand-angle', group:'Inventaire assisté', role:'Piste d’inventaire visuel avec correction utilisateur et protection de la vie privée.', low:18, high:45, qty:1, unit:'module', optional:true, stage:'Concept produit', supplier:'VisionFroid', note:'Piste illustrative, aucune sélection produit.' },
  { id:'scanner', name:'Lecteur de code-barres 2D', group:'Inventaire assisté', role:'Permet une entrée explicite du produit emballé, en complément ou alternative à l’image.', low:15, high:40, qty:1, unit:'lecteur', optional:true, stage:'Concept produit', supplier:'CodeBarre Armor', note:'Interface à confirmer; la quantité restante demande un autre mécanisme.' },
  { id:'weight', name:'Cellules de charge + HX711', group:'Quantités restantes', role:'Estimation de quantité sur des bacs dédiés, pas sur tout le contenu du réfrigérateur.', low:18, high:45, qty:1, unit:'lot de test', optional:true, stage:'Concept produit', supplier:'PèseBocal', note:'Montage mécanique et dérive à tester.' },
  { id:'sensors', name:'Capteurs d’ouverture / humidité', group:'Surveillance', role:'Suivre ouverture de porte et conditions ambiantes comme pistes produit.', low:8, high:25, qty:1, unit:'lot', optional:true, stage:'Concept produit', supplier:'FreshSense', note:'Ne remplace pas des capteurs certifiés.' },
  { id:'display', name:'Écran, buzzer & LEDs', group:'Interface locale', role:'Retour local et indication d’alerte pour une démonstration.', low:8, high:25, qty:1, unit:'lot', optional:true, stage:'Banc technique', supplier:'PixelCuisine', note:'Optionnel si la visualisation logicielle suffit.' },
  { id:'power', name:'Alimentation basse tension protégée', group:'Alimentation', role:'Alimenter le banc de test avec protections adaptées.', low:12, high:30, qty:1, unit:'lot', optional:false, stage:'Banc technique', supplier:'PowerSafe Électronique', note:'Spécifications à vérifier; le secteur 230 V est hors périmètre du banc.' },
  { id:'gateway', name:'Boîtier, passerelle & faisceau', group:'Intégration', role:'Piste d’intégration sur plateforme existante à étudier après validations.', low:25, high:70, qty:1, unit:'lot', optional:true, stage:'Concept produit', supplier:'FroidLogix Connect', note:'N’inclut pas la conception industrielle.' },
];

export const stakeholders = [
 {name:'Conseil d’administration', role:'Décideur & sponsor financier', expects:'Éléments fiables pour décider Go / No-Go.', contributes:'Décisions D1 à D4 et autorisation explicite de toute phase suivante.', fictive:false},
 {name:'Direction générale', role:'Arbitrage stratégique', expects:'Alignement avec la stratégie et les ressources disponibles.', contributes:'Priorités, arbitrages et sponsorisation.'},
 {name:'Équipe projet', role:'Cadrage & pilotage', expects:'Objectifs, périmètre, méthode et responsabilités clairs.', contributes:'Coordination, planning, budget, risques et dossier de décision.'},
 {name:'R&D / bureau d’études', role:'Expertise technique', expects:'Contraintes identifiées tôt sur la plateforme existante.', contributes:'Architecture, intégration et faisabilité technique.'},
 {name:'Production & supply chain', role:'Capacité industrielle', expects:'Visibilité sur volumes, délais, qualité et approvisionnement.', contributes:'Audit de fabricabilité, réparabilité et fournisseurs.'},
 {name:'Marketing & commercial', role:'Marché & positionnement', expects:'Compréhension des usages, du prix et des canaux.', contributes:'Segments, différenciation et modèle économique.'},
 {name:'Juridique, conformité & cybersécurité', role:'Maîtrise des exigences', expects:'Données et exigences réglementaires anticipées.', contributes:'Analyse préliminaire, protection des données et plan de conformité.'},
 {name:'Utilisateurs finaux', role:'Bénéficiaires', expects:'Une expérience utile, simple et digne de confiance.', contributes:'Entretiens et tests avec consentement; profils fictifs à ce stade.'},
 {name:'Distributeurs & SAV', role:'Canal & accompagnement', expects:'Produit vendable, installable et supportable.', contributes:'Retours sur vente, installation, réparabilité et service.'},
];

export const roadmap = [
 {n:'01',title:'Cadrage',detail:'Aligner le problème, le périmètre et les rôles.',gate:'Lancement'},
 {n:'02',title:'Marché & concurrence',detail:'Mesurer les segments, prix et espace de différenciation.',gate:'Données sourcées'},
 {n:'03',title:'Recherche utilisateur',detail:'Comprendre besoins, irritants et réticences réels.',gate:'Désirabilité · D1'},
 {n:'04',title:'Idéation & valeur',detail:'Comparer des concepts et leur logique économique.',gate:'Viabilité · D2'},
 {n:'05',title:'Faisabilité',detail:'Évaluer contraintes techniques, industrielles et de conformité.',gate:'Faisabilité · D3'},
 {n:'06',title:'Dossier de décision',detail:'Consolider résultats, coûts, risques et plan de suite.',gate:'Go / No-Go · D4'},
];
