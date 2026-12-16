# mon-salon: interface web (Angular)

Cette application reçoit les données de l'API Laravel en JSON et les affiche en permettant aussi d'en envoyé vers l'api/

## Pourquoi Angular

Le choix d'angular se porte sur plusieurs raisons:

  - Pas de rechargement de page : c'est une application monopage (SPA). Après une réservation, seule la liste des créneaux est mise à jour, ce qui rend la navigation fluide.

  - Typage avec TypeScript : les données de l'API sont décrites par des interfaces (Slot, Booking). Beaucoup d'erreurs sont ainsi détectées à la compilation, avant l'exécution. Aussi les types de donnes sont connu et cela empêche d'envoyer n'importe quoi vers l'api. Cela peut eviter les injections sql depuis le frontend (passant par le formulaire)

  - Structure claire : les composants, les services et les routes séparent l'affichage des appels à l'API, ce qui facilite la maintenance.

  - Outils intégrés : Angular fournit le routage, les formulaires réactifs avec validation et HttpClient, et Angular Material apporte des composants prêts à l'emploi comme les dialogs.

## Lancement

L'API doit tourner sur le port 8000.

```bash
npm install
npm start 
ou 
ng serve 
```

## Circulation des données

API (JSON) → `BookingService` → composant (signal) → affichage

- `services/booking-service.ts` : effectue les appels HTTP avec `HttpClient`.
- `core/models.ts` : décrit la forme des données (`Slot`, `Booking`).
- `environments/environment.developpement.ts` : redirige vers `http://localhost:8000/api` en développement.

| Écran | Données envoyées | Données reçues | Affichage |
|---|---|---|---|
| Créneaux | aucune | `data` : liste des créneaux | Cartes groupées par date, grisées si réservées |
| Dialog de réservation | `name`, `email`, `slot_id` | `message` de confirmation | Toast, puis liste rechargée |
| Mes réservations | `email` | tableau des réservations | Une carte par réservation |

## Erreurs

Le toast affiche les message d'erreur que l'api renvoi

- serveur injoignable ou erreur 500 : message générique ;
- erreur de validation : messages renvoyés par Laravel ;
- autre erreur : champ `message` de la réponse.
