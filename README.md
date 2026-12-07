# FloraDesk

FloraDesk est une application web de gestion de stock de plantes. Elle permet de consulter, rechercher, filtrer, trier, ajouter, modifier et supprimer des plantes, de suivre des indicateurs de stock et de consulter la météo d'une ville avec un conseil d'arrosage.

## Technologies utilisées

- **HTML5**
- **Tailwind CSS**
- **JavaScript (DOM)**
- **API Open-Meteo** (géocodage et météo, sans clé d'API)
- **JavaScript Modules (import/export)**
- **Fetch API** (async/await)

## Structure du projet

```text
FloraDesk/
├── assets/
│   └── images/
│       ├── plant.png
│       └── no_img.jpg
│
├── js/
│   ├── api.js
│   ├── dashboard.js
│   ├── filters.js
│   ├── inventory.js
│   └── main.js
│
├── index.html
├── plants.json
└── README.md
```

| Fichier | Rôle |
|---|---|
| `api.js` | Récupère les données : plantes (`plants.json`), coordonnées d'une ville et prévisions météo |
| `dashboard.js` | Calcule et affiche les trois indicateurs (références, quantités, valeur totale) |
| `filters.js` | Recherche, filtre par catégorie et tri |
| `inventory.js` | Affichage des cartes, formulaires, validation, ajout, modification, suppression et affichage météo |
| `main.js` | Écouteurs d'événements : relie l'interface aux fonctions des autres fichiers |

## Fonctionnalités implémentées

### 1. Affichage de l'inventaire

- Les plantes sont chargées depuis `plants.json` et affichées sous forme de cartes (image, nom, catégorie, exposition, stock, prix).
- Un badge **Stock critique** apparaît quand la quantité est inférieure ou égale à 5.
- Gestion des trois états de l'interface :
  - **chargement** : message affiché pendant la récupération des données
  - **erreur** : message si le fichier ne peut pas être chargé
  - **vide** : message « résultats introuvables » quand aucune plante ne correspond

### 2. Recherche, filtre et tri

- Recherche par nom commun ou nom scientifique.
- Filtre par catégorie.
- Tri par nom (A-Z, Z-A), par prix et par quantité (croissant, décroissant).
- Les trois critères se combinent, et restent actifs après un ajout, une modification ou une suppression.

### 3. Ajout, modification et suppression

- **Ajout** et **modification** dans des fenêtres de dialogue, avec une validation commune :
  - nom : lettres, espaces et accents uniquement, non vide
  - quantité : entier supérieur ou égal à 0
  - prix : nombre supérieur ou égal à 0, avec deux décimales maximum
- Les messages d'erreur s'affichent sous chaque champ et sont effacés à l'ouverture du formulaire.
- La fenêtre ne se ferme que si la validation réussit.
- **Suppression** avec confirmation.

### 4. Tableau de bord et météo

- Trois indicateurs mis à jour à chaque ajout, modification ou suppression : nombre de références, quantité totale et valeur financière totale.
- Recherche météo par ville : température, vent et précipitations.
- Un conseil d'arrosage est affiché selon les conditions (pluie, vent, chaleur, froid).
- Messages distincts pour une ville introuvable et pour une erreur de connexion.
