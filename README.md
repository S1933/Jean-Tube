# Video Streaming App

Application de streaming vidéo moderne développée avec React, TypeScript et Vite.

## 📋 Description

Cette application permet de visualiser et de lire des vidéos dans une interface utilisateur intuitive et responsive. Elle inclut une grille de vidéos, un lecteur vidéo intégré, et une navigation par barre latérale.

## ✨ Fonctionnalités

- 🎬 Lecture de vidéos en streaming
- 🖼️ Affichage des miniatures de vidéos
- 📱 Interface responsive et moderne
- 🎨 Design élégant avec composants React
- 🔍 Navigation intuitive avec barre latérale
- ⚡ Développement rapide avec Vite

## 🛠️ Technologies utilisées

- **React 18** - Bibliothèque JavaScript pour l'interface utilisateur
- **TypeScript** - Typage statique pour JavaScript
- **Vite** - Outil de build ultra-rapide
- **Lucide React** - Bibliothèque d'icônes
- **Fluent FFmpeg** - Traitement vidéo

## 📦 Installation

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

### Étapes d'installation

1. Cloner le dépôt :
```bash
git clone <url-du-dépôt>
cd video-streaming-app
```

2. Installer les dépendances :
```bash
npm install
```

3. Copier les fichiers médias et générer les données :
```bash
npm run copy-media
npm run generate
```

## 🚀 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Compile l'application pour la production |
| `npm run preview` | Prévisualise le build de production |
| `npm run copy-media` | Copie les vidéos et miniatures dans le dossier public |
| `npm run generate` | Génère les données de vidéos |

## 📁 Structure du projet

```
video-streaming-app/
├── public/                 # Fichiers statiques
│   ├── Videos/            # Vidéos pour la production
│   └── thumbnails/        # Miniatures pour la production
├── src/
│   ├── components/        # Composants React
│   │   ├── Header.tsx     # En-tête de l'application
│   │   ├── Sidebar.tsx    # Barre latérale de navigation
│   │   ├── VideoCard.tsx  # Carte de vidéo
│   │   ├── VideoGrid.tsx  # Grille de vidéos
│   │   └── VideoPlayer.tsx # Lecteur vidéo
│   ├── data/
│   │   └── videos.ts      # Données des vidéos
│   ├── App.tsx            # Composant principal
│   ├── main.tsx           # Point d'entrée
│   └── index.css          # Styles globaux
├── scripts/
│   └── generate-videos.js # Script de génération de données
├── Videos/                # Vidéos source
├── thumbnails/            # Miniatures source
├── index.html             # Template HTML
├── package.json           # Configuration du projet
├── tsconfig.json          # Configuration TypeScript
└── vite.config.ts         # Configuration Vite
```

## 🎯 Utilisation

### Démarrer le serveur de développement

```bash
npm run dev
```

L'application sera accessible à l'adresse `http://localhost:3000` (ou le port disponible suivant).

### Compiler pour la production

```bash
npm run build
```

Les fichiers compilés seront dans le dossier `dist`.

### Prévisualiser le build de production

```bash
npm run preview
```

## 📝 Notes

- Les vidéos et miniatures doivent être placées dans les dossiers `Videos/` et `thumbnails/` à la racine du projet
- Le script `copy-media` copie ces fichiers dans le dossier `public/` pour le build
- Le script `generate` crée automatiquement les données de vidéos à partir des fichiers disponibles

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

Ce projet est privé.

---

Développé avec ❤️
