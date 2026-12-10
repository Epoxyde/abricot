# Abricot — Frontend

Frontend d’Abricot.co, une plateforme SaaS de gestion de projets et de tâches destinée aux freelances.

L’interface vise à centraliser le suivi des projets, l’organisation des tâches et la collaboration entre contributeurs. Elle s’appuie sur une API Express indépendante pour l’authentification, les permissions et la persistance des données.

## État du développement

Le socle technique et la navigation sont en place : Next.js, React, TypeScript, Tailwind CSS, menu responsive et pied de page partagés. Les logos, les icônes de navigation et leurs états de survol sont issus de la maquette. Les polices Inter et Manrope sont chargées avec `next/font`.

L’inscription, la connexion et la déconnexion sont fonctionnelles. Les formulaires reprennent les visuels de la maquette et affichent les erreurs de saisie, les identifiants incorrects et les adresses déjà utilisées. Les pages de l’application nécessitent une session validée par le backend. Le menu affiche les initiales du nom, ou la première lettre de l’email lorsque le nom n’est pas renseigné.

La liste des projets et leur création sont fonctionnelles : cartes avec progression réelle, équipe, recherche et sélection de contributeurs existants. Le détail des projets, la gestion des tâches et la modification du compte affichent encore des contenus provisoires. Le profil connecté et son adresse email sont disponibles dans « Mon compte », ainsi que le bouton de déconnexion.

## Navigation

| Route              | Contenu actuel                           |
| ------------------ | ---------------------------------------- |
| `/`                | Redirection vers le tableau de bord      |
| `/tableau-de-bord` | Accueil provisoire du tableau de bord    |
| `/projets`         | Liste des projets et fenêtre de création |
| `/projets/[id]`    | Emplacement du futur détail d’un projet  |
| `/mon-compte`      | Profil connecté et déconnexion           |
| `/connexion`       | Formulaire de connexion                  |
| `/inscription`     | Formulaire d’inscription                 |
| Route inconnue     | Page 404 avec retour au tableau de bord  |

Le groupe `(application)` partage le menu et le pied de page. Le groupe `(auth)` regroupe les écrans de connexion et d’inscription, avec leur logo et leur photographie. Ces noms de dossiers n’apparaissent pas dans les URL. La route `/projets/[id]` exige une connexion, mais reste un emplacement provisoire : elle ne vérifie pas encore l’existence d’un projet ni les droits d’accès à celui-ci.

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

Lancer également le backend selon son README pour utiliser les comptes. Par défaut, Next.js contacte `http://localhost:8000`. Pour changer cette adresse, copier `.env.example` vers `.env.local`, modifier `API_URL`, puis redémarrer Next.js. Cette variable est réservée au serveur ; le secret JWT reste exclusivement dans le backend.

## Authentification

Les formulaires appellent des Server Actions Next.js, qui transmettent les identifiants à l’API Express (`POST /auth/register` et `POST /auth/login`). Une inscription réussie connecte directement l’utilisateur et ouvre le tableau de bord.

Le JWT fourni par Express est conservé dans un cookie `HttpOnly`, `SameSite=Lax`, avec `Secure` en production (HTTPS requis). Son expiration suit celle du jeton. Il n’est transmis ni aux composants client ni au stockage JavaScript du navigateur. Le frontend ne signe pas de JWT et ne connaît pas le secret du backend.

Chaque page privée et le layout vérifient le profil avec `GET /auth/profile`, sans cache persistant. La déduplication React évite les appels répétés pendant un même rendu. Un jeton absent, invalide ou expiré renvoie vers `/connexion`. Les formulaires publics redirigent un utilisateur déjà connecté vers le tableau de bord. Une panne du backend affiche une erreur et permet de réessayer ; elle ne supprime pas la session.

La déconnexion supprime le cookie du navigateur. Le backend fourni ne propose pas de révocation des JWT : un jeton copié auparavant reste valide jusqu’à son expiration. Les futures opérations sur les projets et tâches devront aussi vérifier la session et les permissions côté API ; masquer une page ne suffit pas à autoriser une opération.

L’inscription demande uniquement un email et un mot de passe, conformément à la maquette ; le nom est facultatif dans l’API. Le mot de passe respecte les critères du backend : au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial parmi `@$!%*?&`, uniquement avec ces caractères et des lettres non accentuées. Le lien « Mot de passe oublié ? » indique que la réinitialisation n’est pas disponible : aucun endpoint ne la prend en charge actuellement.

## Projets

La liste affiche les projets dont l’utilisateur est propriétaire ou membre, dans l’ordre de dernière modification renvoyé par `GET /projects`. Les cartes montrent le propriétaire et les contributeurs, sans compter deux fois une personne. Chaque carte ouvre la route de détail, dont le contenu métier reste à développer.

La progression correspond au nombre de tâches `DONE` divisé par le nombre total de tâches, arrondi à l’entier. Les tâches annulées restent dans le total ; un projet sans tâche affiche 0 %. L’API de liste ne fournit pas le compteur des tâches terminées : le frontend appelle `GET /projects/:id/tasks` pour les projets non vides, par groupes de quatre appels maximum. Si cette récupération échoue, la carte indique que la progression est indisponible plutôt que d’afficher un faux pourcentage. Une API fournissant directement ces compteurs serait préférable pour un grand volume de projets.

La création passe par une Server Action authentifiée et `POST /projects`. Le titre contient 2 à 100 caractères et la description 1 à 500 caractères. La description est demandée dans l’interface conformément à la maquette, même si l’API l’accepte vide. Les contributeurs sont facultatifs et recherchés par nom ou email à partir de deux caractères (`GET /users/search`). Seuls les comptes existants peuvent être sélectionnés ; cela n’envoie pas d’invitation par email. Le propriétaire n’est pas proposé comme contributeur.

Après création, la fenêtre se ferme et la liste est actualisée. Le dialogue natif garde le focus à l’intérieur, se ferme avec Échap, la croix ou un clic sur le fond, puis rend le focus au bouton d’ouverture. Pendant l’envoi, les champs et la fermeture sont bloqués pour éviter les doubles soumissions. Les erreurs conservent les valeurs saisies.

Les états de chargement, de liste vide et d’erreur sont prévus. La page d’erreur propose de réessayer ; les appels authentifiés redirigent vers la connexion si le backend refuse la session.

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
- `src/components/auth/` : présentation et formulaires d’authentification.
- `src/components/projects/` : cartes projet, dialogue de création et sélection de contributeurs.
- `src/app/actions/auth.ts` : inscription, connexion et déconnexion côté serveur.
- `src/app/actions/projects.ts` : création de projet et recherche de collaborateurs côté serveur.
- `src/lib/projects/` : types et récupération des projets et de leur progression.
- `src/lib/auth/` : validation, types et vérification de session.
- `src/lib/api.ts` : appels au backend sans cache, avec délai limite et gestion des erreurs.
- `src/app/globals.css` : styles globaux.
- `next.config.ts` : configuration Next.js et intégration Tailwind avec Turbopack.
- `public/images/` : logos, icônes SVG et photographies exportés de la maquette.

## Choix techniques

- Next.js et React : pages et layouts partagés avec l’App Router, composants réutilisables pour les interfaces et les interactions.
- TypeScript : vérification des types pour détecter les incohérences de données pendant le développement.
- Tailwind CSS : composition des styles et des variantes responsive dans les composants, avec compilation par le chargeur Turbopack officiel.
- ESLint et sa configuration Next.js : contrôle du code et des règles React.
- Prettier : mise en forme uniforme ; eslint-config-prettier évite les conflits de règles.

Les couleurs communes sont centralisées dans `globals.css`. Les pages métier seront intégrées à partir de la [maquette Abricot](https://www.figma.com/design/yQlhgyqZPikwG6Q7EHkLy6/Abricot--Copy-). Le menu et les formulaires utilisent des composants client pour les interactions ; les pages, les appels à l’API et la gestion du cookie restent côté serveur. Les formulaires utilisent `useActionState` et les Server Actions, sans bibliothèque supplémentaire.

## Vérification du parcours de connexion

Avec les deux serveurs lancés :

1. Ouvrir `/projets` dans une fenêtre privée : la page doit rediriger vers `/connexion`.
2. Soumettre des champs vides ou un email invalide : les erreurs doivent être associées aux champs et annoncées au clavier/lecteur d’écran.
3. Créer un compte dans `/inscription` : le tableau de bord doit s’ouvrir.
4. Recharger la page, puis ouvrir « Mon compte » : l’adresse email doit rester affichée.
5. Se déconnecter, puis essayer une mauvaise connexion et une inscription avec la même adresse : les messages correspondants doivent apparaître.
6. Se reconnecter avec les bons identifiants, puis vérifier la navigation sur mobile et au clavier.

## Vérification des projets

1. Avec un nouveau compte, ouvrir `/projets` et vérifier l’état vide.
2. Ouvrir la création, vérifier le focus sur le titre, puis fermer avec Échap : le focus revient au bouton.
3. Créer un projet avec un titre, une description et un compte existant comme contributeur : la carte apparaît sans rechargement manuel.
4. Recharger la page : le projet et son équipe restent affichés.
5. Se connecter avec le contributeur : le projet partagé est visible, les projets privés du propriétaire restent absents.
6. Vérifier la progression sur un projet contenant des tâches : une tâche `DONE` sur deux affiche 50 %.
7. Vérifier la liste et la fenêtre à 320 pixels de large, ainsi que la navigation au clavier.

## VS Code

Ouvrir ce dossier ou l’ajouter comme dossier à un espace de travail. Installer les extensions recommandées ESLint, Prettier et Tailwind CSS IntelliSense pour activer les outils de l’éditeur et le formatage à l’enregistrement.

Ces recommandations apparaissent dans la vue Extensions (`@recommended`) et peuvent déclencher une notification. Elles n’installent aucune extension automatiquement.

## Git

Ce dossier est lié à https://github.com/Epoxyde/abricot.git. Le backend possède son propre dépôt Git. Exécuter les commandes Git du frontend depuis ce dossier. Les dépendances, fichiers de compilation et fichiers `.env` sont ignorés.
