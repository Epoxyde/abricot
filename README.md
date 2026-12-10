# Abricot — Frontend

Frontend d’Abricot.co, une plateforme SaaS de gestion de projets et de tâches destinée aux freelances.

L’interface vise à centraliser le suivi des projets, l’organisation des tâches et la collaboration entre contributeurs. Elle s’appuie sur une API Express indépendante pour l’authentification, les permissions et la persistance des données.

## État du développement

Le socle technique et la navigation sont en place : Next.js, React, TypeScript, Tailwind CSS, menu responsive et pied de page partagés. Les logos, les icônes de navigation et leurs états de survol sont issus de la maquette. Les polices Inter et Manrope sont chargées avec `next/font`.

Les pages métier affichent encore des contenus provisoires. Aucune donnée utilisateur n’est chargée et les routes ne sont pas encore protégées. L’authentification, les appels à l’API, les contrôles d’accès et les formulaires seront implémentés dans la suite du développement. Le bouton « MC » ouvre le compte ; il ne représente pas un utilisateur connecté.

## Navigation

| Route              | Contenu actuel                                           |
| ------------------ | -------------------------------------------------------- |
| `/`                | Redirection vers le tableau de bord                      |
| `/tableau-de-bord` | Accueil provisoire du tableau de bord                    |
| `/projets`         | Accueil provisoire des projets                           |
| `/projets/[id]`    | Emplacement du futur détail d’un projet                  |
| `/mon-compte`      | Accueil provisoire du compte et liens d’authentification |
| `/connexion`       | Page réservée au futur formulaire de connexion           |
| `/inscription`     | Page réservée au futur formulaire d’inscription          |
| Route inconnue     | Page 404 avec retour au tableau de bord                  |

Le groupe `(application)` partage le menu et le pied de page. Le groupe `(auth)` dispose d’un en-tête simplifié. Ces noms de dossiers n’apparaissent pas dans les URL. La route `/projets/[id]` est un emplacement provisoire : elle ne vérifie pas encore l’existence d’un projet ni les droits d’accès.

Le menu indique la page active, y compris pour le détail d’un projet. Un lien d’évitement et des indicateurs de focus facilitent la navigation au clavier. Sur mobile, la navigation passe sur une seconde ligne.

## Périmètre fonctionnel

L’application cible couvre les comptes, les projets, les tâches, les affectations, les commentaires et les vues du tableau de bord. Les écrans de génération automatique de tâches seront intégrés visuellement uniquement : aucun appel à un service d’IA ni génération effective n’est prévu.

## Démarrer

Prérequis : Node.js 20.9 minimum (Node.js 22 utilisé pour cette initialisation), npm. Une connexion réseau est nécessaire au premier chargement des polices Google pendant la compilation ; elles sont ensuite servies par Next.js, sans requête vers Google depuis le navigateur.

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
- `src/app/page.tsx` : redirection vers le tableau de bord.
- `src/app/(application)/` : pages partageant la navigation principale.
- `src/app/(auth)/` : pages de connexion et d’inscription.
- `src/app/not-found.tsx` : page 404.
- `src/components/layout/` : menu, pied de page et structure commune.
- `src/components/ui/` : titres de page et contenus provisoires réutilisables.
- `src/app/globals.css` : styles globaux.
- `next.config.ts` : configuration Next.js et intégration Tailwind avec Turbopack.
- `public/images/` : logos et icônes SVG exportés de la maquette.

## Choix techniques

- Next.js et React : pages et layouts partagés avec l’App Router, composants réutilisables pour les interfaces et les interactions.
- TypeScript : vérification des types pour détecter les incohérences de données pendant le développement.
- Tailwind CSS : composition des styles et des variantes responsive dans les composants, avec compilation par le chargeur Turbopack officiel.
- ESLint et sa configuration Next.js : contrôle du code et des règles React.
- Prettier : mise en forme uniforme ; eslint-config-prettier évite les conflits de règles.

Les couleurs communes sont centralisées dans `globals.css`. Les pages métier seront intégrées à partir de la [maquette Abricot](https://www.figma.com/design/yQlhgyqZPikwG6Q7EHkLy6/Abricot--Copy-). Seul le menu nécessite actuellement un composant client, pour connaître la route active ; les pages et layouts restent des composants serveur.

## VS Code

Ouvrir ce dossier ou l’ajouter comme dossier à un espace de travail. Installer les extensions recommandées ESLint, Prettier et Tailwind CSS IntelliSense pour activer les outils de l’éditeur et le formatage à l’enregistrement.

Ces recommandations apparaissent dans la vue Extensions (`@recommended`) et peuvent déclencher une notification. Elles n’installent aucune extension automatiquement.

## Git

Ce dossier est lié à https://github.com/Epoxyde/abricot.git. Le backend possède son propre dépôt Git. Exécuter les commandes Git du frontend depuis ce dossier. Les dépendances, fichiers de compilation et fichiers `.env` sont ignorés.
