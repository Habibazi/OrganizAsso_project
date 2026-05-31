# Organiz'Asso — version avec composants du document de mi-parcours

Cette version respecte l'arborescence fonctionnelle annoncée dans le document de mi-parcours :

```text
App.jsx
|-- AuthContainer.jsx
| |-- SignInForm.jsx
| |-- SignUpForm.jsx
| `-- SignOutButton.jsx
|
`-- MainPage.jsx
 |-- TopBar.jsx
 |-- ForumPublic.jsx
 | |-- MessageSearch.jsx
 | |-- ThreadList.jsx
 | | `-- ThreadItem.jsx
 | | |-- ReplySection.jsx
 | | |-- UpdateMessage.jsx
 | | `-- RemoveMessage.jsx
 | `-- NewMessageForm.jsx
 |-- ProfilePage.jsx
 | |-- MemberInfo.jsx
 | |-- MemberMessages.jsx
 | `-- AccountPreferences.jsx
 |-- MemberDirectory.jsx
 | `-- MemberCard.jsx
 |-- SearchPage.jsx
 | `-- SearchResultList.jsx
 `-- AdminSpace.jsx
 |-- AdminTools.jsx
 |-- PendingRequests.jsx
 |-- RoleManager.jsx
 `-- ForumPrive.jsx
 |-- ThreadList.jsx
 `-- NewMessageForm.jsx
api/
|-- messageService.jsx
`-- userService.jsx
context/
`-- AuthContext.jsx
```

## Lancer le serveur

```bash
cd server
npm install
cp .env.example .env
npm run init-db
npm run dev
```

Le serveur démarre sur `http://localhost:8000`.

## Lancer le client

Dans un deuxième terminal :

```bash
cd client
npm install
npm run dev
```

Le client démarre sur `http://localhost:5173`.

## Compte administrateur par défaut

```text
Email : admin@organizasso.fr
Mot de passe : Admin123!
```

## Fonctionnalités

- Inscription d'un membre avec statut `pending`.
- Validation ou refus par administrateur.
- Connexion avec JWT.
- Forum public pour les membres validés.
- Forum privé réservé aux administrateurs.
- Messages, réponses, modification, suppression et recherche.
- Profil, annuaire, recherche globale, espace admin et gestion des rôles.
