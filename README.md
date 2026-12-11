[English](README.en.md)

# Gestionnaire de tâches en React

Une application de gestion de tâches avec création et export CSV.

## Contexte

**Cours** : Cadriciel Web côté client (React)  
**Session** : Automne 2026  
**Établissement** : Collège Ahuntsic (AEC Programmation web)

**Travail d'équipe** : 50 % du travail est fourni par William.  
**Base fournie par le prof** : Structure de base et instructions initiales.

## Fonctionnalités

- Ajout de nouvelles tâches
- Affichage de la liste des tâches
- Formulaire d'export CSV des tâches
- Interface utilisateur interactive

## Technologies

- **React** - Bibliothèque UI
- **Vite** - Build tool
- **TypeScript** - Typage statique

## Lancer le projet

```bash
npm install
npm run dev
```

L'application est accessible sur `http://localhost:5173` par défaut.

Pour construire :

```bash
npm run build
```

Pour lancer le preview :

```bash
npm run preview
```

## Structure

```
gestionnaire-taches-react/
├── src/              # Code source React
│   ├── App.jsx       # Composant principal
│   └── index.css     # Styles globaux
├── public/           # Ressources publiques
├── index.html        # Fichier HTML principal
├── vite.config.js    # Configuration Vite
└── package.json      # Dépendances et scripts
```

## Licence

MIT - Voir [LICENSE](LICENSE) pour plus de détails.

## Auteur

William Duplessis