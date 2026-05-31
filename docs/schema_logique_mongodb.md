# Schéma logique de la base de données MongoDB

Base de données : `organizasso`

Le projet utilise deux collections principales : `users` et `messages`.

## 1. Collection `users`

Cette collection stocke les comptes utilisateurs.

```js
{
  _id: ObjectId,
  name: String,
  email: String,
  passwordHash: String,
  role: String,          // "member" ou "admin"
  status: String,        // "pending", "validated" ou "rejected"
  createdAt: Date,
  updatedAt: Date
}
```

### Contraintes logiques

- `email` est unique.
- `role` vaut :
  - `member` pour un membre normal ;
  - `admin` pour un administrateur.
- `status` vaut :
  - `pending` après l'inscription ;
  - `validated` quand un admin accepte le compte ;
  - `rejected` quand un admin refuse le compte.

### Index proposés

```js
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ status: 1 })
db.users.createIndex({ role: 1 })
```

## 2. Collection `messages`

Cette collection stocke les messages du forum public et du forum privé.

```js
{
  _id: ObjectId,
  forum: String,          // "public" ou "private"
  content: String,
  authorId: ObjectId,
  authorName: String,
  createdAt: Date,
  updatedAt: Date,
  replies: [
    {
      _id: ObjectId,
      content: String,
      authorId: ObjectId,
      authorName: String,
      createdAt: Date,
      updatedAt: Date
    }
  ]
}
```

### Contraintes logiques

- `forum` vaut :
  - `public` pour le forum des membres validés ;
  - `private` pour le forum réservé aux administrateurs.
- Un membre validé peut lire et écrire dans le forum public.
- Seul un administrateur peut lire et écrire dans le forum privé.
- Un message peut contenir plusieurs réponses.

### Index proposés

```js
db.messages.createIndex({ forum: 1, createdAt: -1 })
db.messages.createIndex({ authorId: 1 })
db.messages.createIndex({ content: "text" })
```

## 3. Relations logiques

Même si MongoDB n'est pas relationnel, les liens logiques sont les suivants :

```text
users._id 1 ---- N messages.authorId
users._id 1 ---- N messages.replies.authorId
```

Un utilisateur peut publier plusieurs messages. Un message appartient à un auteur. Les réponses sont intégrées directement dans le document du message pour simplifier l'affichage d'un fil de discussion.

## 4. Choix de modélisation

Les réponses sont stockées dans le tableau `replies` à l'intérieur des messages, car dans ce projet les fils restent simples. Cela évite une troisième collection et permet de récupérer un message avec ses réponses en une seule requête.

Si l'application devenait plus grande, il serait possible de créer une collection `replies` séparée pour mieux gérer un très grand nombre de réponses.
