# Smart Fridge — site de soutenance

Site statique Astro/TypeScript pour présenter le projet et préparer la soutenance.

## Source de vérité éditoriale

Les pages sont synthétisées à partir du clone officiel `Smart-Fridge-Final`, baseline consultée le 17/12/2026 (commit `e480c116`, Gantt V2.22). Les documents du clone officiel ne sont pas modifiés. Les JSON éditoriaux préparés pour le site sont versionnés dans `src/data/` avec leurs références aux sources.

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

Accueil interactif, cadrage, recherche, concept produit, banc technique, planning Gantt V2.22, budget, composants, parties prenantes, risques et communication.
