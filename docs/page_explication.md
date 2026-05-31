# Page d'explication du projet

## 1. Répartition du travail dans le binôme

### Habibulrahman Azizi

- Mise en place de la structure générale du projet.
- Création du serveur Express.
- Connexion à MongoDB avec le driver officiel `mongodb`.
- Développement des routes d'authentification : inscription, connexion, récupération de l'utilisateur connecté.
- Mise en place des droits d'accès : membre validé et administrateur.
- Développement des routes de messages : création, lecture, réponse, modification, suppression et recherche.
- Préparation du schéma logique MongoDB.

### Rehyann Bouteiller

- Organisation de l'interface React.
- Création des composants principaux : authentification, forum public, profil, annuaire, recherche et espace admin.
- Mise en place des services front-end `userService.jsx` et `messageService.jsx`.
- Mise en place du contexte global `AuthContext.jsx`.
- Préparation de la collection Postman et des tests manuels.
- Travail sur le CSS et l'organisation visuelle de l'application.

## 2. Problèmes rencontrés

### Gestion des rôles

Le point le plus important était de bien distinguer les types d'utilisateurs : visiteur, utilisateur en attente, membre validé et administrateur. Pour éviter les erreurs, les vérifications sont faites côté serveur avec des middlewares. Le client cache aussi les boutons non autorisés, mais la vraie sécurité reste côté serveur.

### Connexion entre React et Express

Nous avons dû configurer CORS pour permettre au client React, lancé sur le port `5173`, de communiquer avec l'API Express, lancée sur le port `8000`.

### Structure des messages et réponses

Nous avons choisi de stocker les réponses dans le même document MongoDB que le message principal. C'est plus simple pour afficher un fil complet, mais ce choix peut devenir limité si un message reçoit énormément de réponses.

### Authentification

Nous avons utilisé un token JWT stocké côté client. Ce choix simplifie les tests avec Postman et évite de gérer une session serveur persistante. Le token est envoyé dans l'en-tête `Authorization`.

## 3. Ce qui reste à faire

- Ajouter une meilleure validation des formulaires côté client.
- Ajouter une pagination pour les messages si le forum devient grand.
- Améliorer l'affichage des erreurs pour l'utilisateur.
- Ajouter la possibilité de modifier ou supprimer une réponse.
- Ajouter un vrai système de préférences utilisateur dans `AccountPreferences`.
- Ajouter des tests automatisés côté serveur.
- Améliorer le design visuel de certaines pages.

## 4. Choix de modélisation différents de ceux suggérés en cours

Le cours suggère parfois de séparer fortement chaque ressource dans une collection différente. Ici, nous avons gardé seulement deux collections principales : `users` et `messages`.

La raison est que le projet reste de taille raisonnable. Les réponses sont intégrées directement dans les messages pour simplifier la récupération et l'affichage d'un fil de discussion complet.

Nous avons aussi utilisé un champ `forum` dans la collection `messages` au lieu de créer deux collections séparées pour le forum public et le forum privé. Cela évite de dupliquer la logique des routes et permet de filtrer simplement les messages selon le type de forum.
