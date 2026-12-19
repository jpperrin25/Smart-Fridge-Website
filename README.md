# Smart Fridge — site de soutenance

Site statique Astro/TypeScript pour présenter le projet et préparer la soutenance.

## Source de vérité éditoriale

Les pages sont synthétisées à partir du clone officiel `Smart-Fridge-Final`, clone final vérifié au commit `5314192` (Gantt V2.23, Budget V1.3, registre V2.1), et du PowerPoint final de soutenance (19 diapositives). Les documents officiels ne sont pas modifiés. Les données éditoriales de `src/data/` conservent leurs références et leurs réserves; les charges du Gantt et de la présentation restent séparées lorsqu’elles divergent.

Les états planifiés, estimatifs, fictifs, conditionnels et non attestés sont explicitement distingués. Les plaquettes fournisseurs/parties prenantes sont fictives. Le budget projet et les scénarios de composants interactifs ont des périmètres séparés.

## Développement local

```sh
npm ci
npm run dev
```

## Compilation et GitHub Pages

```sh
npm run build
```

GitHub Actions construit et publie le site : https://jpperrin25.github.io/Smart-Fridge-Website/

## Pages

Accueil avec scène Three.js manipulable, cadrage, recherche, concept produit, banc technique, planning Gantt V2.23, budget HT V1.3 avec simulation RH distincte, composants, parties prenantes, risques V2.0 et parcours de communication interactifs.
