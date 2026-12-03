# Abricot — Frontend

Frontend d’Abricot.co, une plateforme SaaS de gestion de projets et de tâches destinée aux freelances.

L’interface vise à centraliser le suivi des projets, l’organisation des tâches et la collaboration entre contributeurs. Elle s’appuie sur une API Express indépendante pour l’authentification, les permissions et la persistance des données.

## État du développement

Le socle technique est initialisé : Next.js, React, TypeScript, Tailwind CSS et les outils de qualité du code. Une page d’accueil provisoire est disponible.

Les parcours d’authentification, le tableau de bord, la gestion des projets et des tâches ainsi que les commentaires restent à implémenter. Les maquettes servent de référence pour l’intégration ; l’interface cible doit être responsive et accessible.

## Démarrer

Prérequis : Node.js 20.9 minimum (Node.js 22 utilisé pour cette initialisation), npm.

Depuis ce dossier :

```sh
npm ci
npm run dev
```

L’interface est accessible sur http://localhost:8001. Le backend Express est un projet séparé, accessible sur http://localhost:8000. Le port 8001 correspond à une origine déjà autorisée par le backend en développement local.

## Commandes

```sh
npm run lint
npm run typecheck
npm run format:check
npm run format
npm run build
npm start
```

`format` applique la mise en forme ; `format:check` la vérifie sans modifier les fichiers. `build` prépare la version de production ; `start` la lance après compilation.

## Organisation

- `src/app/layout.tsx` : structure commune, langue et métadonnées.
- `src/app/page.tsx` : page d’accueil provisoire.
- `src/app/globals.css` : styles globaux.
- `next.config.ts` : configuration Next.js et intégration Tailwind avec Turbopack.
- `public/` : fichiers statiques.

## Choix techniques

- Next.js et React : pages et layouts partagés avec l’App Router, composants réutilisables pour les interfaces et les interactions.
- TypeScript : vérification des types pour détecter les incohérences de données pendant le développement.
- Tailwind CSS : composition des styles et des variantes responsive dans les composants, avec compilation par le chargeur Turbopack officiel.
- ESLint et sa configuration Next.js : contrôle du code et des règles React.
- Prettier : mise en forme uniforme ; eslint-config-prettier évite les conflits de règles.

Les styles actuels sont provisoires. Les couleurs, polices et composants de la maquette seront intégrés dans les prochaines étapes.

## VS Code

Ouvrir ce dossier ou l’ajouter comme dossier à un espace de travail. Installer les extensions recommandées ESLint, Prettier et Tailwind CSS IntelliSense pour activer les outils de l’éditeur et le formatage à l’enregistrement.

Ces recommandations apparaissent dans la vue Extensions (`@recommended`) et peuvent déclencher une notification. Elles n’installent aucune extension automatiquement.

## Git

Ce dossier est lié à https://github.com/Epoxyde/abricot.git. Le backend possède son propre dépôt Git. Exécuter les commandes Git du frontend depuis ce dossier. Les dépendances, fichiers de compilation et fichiers `.env` sont ignorés.
