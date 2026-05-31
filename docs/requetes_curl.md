# Requêtes curl de test

Adresse de base :

```bash
BASE=http://localhost:8000/api
```

## 1. Vérifier que le serveur fonctionne

```bash
curl http://localhost:8000/api/health
```

## 2. Inscription d'un membre

```bash
curl -X POST http://localhost:8000/api/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Membre Test",
    "email": "membre@test.fr",
    "password": "Test123!",
    "password2": "Test123!"
  }'
```

## 3. Connexion admin

```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@organizasso.fr",
    "password": "Admin123!"
  }'
```

Copier le token obtenu :

```bash
ADMIN_TOKEN="coller_le_token_ici"
```

## 4. Voir les utilisateurs en attente

```bash
curl http://localhost:8000/api/admin/pending-users \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

## 5. Valider un utilisateur

Remplacer `USER_ID` par l'identifiant de l'utilisateur en attente.

```bash
curl -X PATCH http://localhost:8000/api/admin/validate/USER_ID \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

## 6. Connexion membre

```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "membre@test.fr",
    "password": "Test123!"
  }'
```

Copier le token obtenu :

```bash
MEMBER_TOKEN="coller_le_token_ici"
```

## 7. Créer un message public

```bash
curl -X POST http://localhost:8000/api/messages \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $MEMBER_TOKEN" \
  -d '{
    "forum": "public",
    "content": "Bonjour, ceci est un premier message sur le forum public."
  }'
```

## 8. Lire les messages publics

```bash
curl http://localhost:8000/api/messages?forum=public \
  -H "Authorization: Bearer $MEMBER_TOKEN"
```

## 9. Répondre à un message

Remplacer `MESSAGE_ID`.

```bash
curl -X POST http://localhost:8000/api/messages/MESSAGE_ID/replies \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $MEMBER_TOKEN" \
  -d '{
    "content": "Je réponds à ce message."
  }'
```

## 10. Rechercher un message

```bash
curl "http://localhost:8000/api/messages/search?q=Bonjour&forum=public" \
  -H "Authorization: Bearer $MEMBER_TOKEN"
```

## 11. Créer un message privé admin

```bash
curl -X POST http://localhost:8000/api/messages \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{
    "forum": "private",
    "content": "Message réservé aux administrateurs."
  }'
```
