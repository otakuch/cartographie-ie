# Cartographie des acteurs français non étatiques de l'IE

Carte interactive des acteurs français non étatiques de l'intelligence économique.

**Auteur** : Augustin de Colnet  
**Version** : 2.0 - Février 2026  
**Nombre d'acteurs** : 27 acteurs répartis en 5 familles

## 🚀 Installation

### Prérequis
- Node.js 18 ou supérieur
- npm ou yarn

### Installation des dépendances

```bash
npm install
```

### Lancement en développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

### Build de production

```bash
npm run build
```

Les fichiers de production seront dans le dossier `dist/`.

## 🛠️ Utilisation avec Claude Code

Pour modifier ce projet avec Claude Code :

```bash
# Installer Claude Code globalement
npm install -g @anthropic-ai/claude-code

# Naviguer dans le dossier du projet
cd cartographie-ie

# Lancer Claude Code
claude
```

### Exemples de modifications à demander :

- "Ajoute une fonctionnalité d'export en PNG"
- "Ajoute un nouvel acteur dans la catégorie Médias"
- "Change la couleur de la catégorie Think tanks"
- "Ajoute une animation de pulsation sur le nœud central"
- "Ajoute un mode plein écran"
- "Implémente un filtre par année de création"

## 📁 Structure du projet

```
cartographie-ie/
├── public/
│   └── favicon.svg          # Favicon SVG
├── src/
│   ├── components/
│   │   └── IEMap.jsx        # Composant principal de la carte
│   ├── data/
│   │   └── actors.js        # Données des 27 acteurs
│   ├── App.jsx              # Composant racine
│   ├── main.jsx             # Point d'entrée
│   └── index.css            # Styles globaux
├── index.html               # Page HTML principale
├── package.json             # Dépendances et scripts
├── vite.config.js           # Configuration Vite
└── README.md                # Ce fichier
```

## ✨ Fonctionnalités

- 🌐 **Visualisation en réseau** : Toile d'araignée interactive avec 5 catégories
- 🔍 **Zoom et déplacement** : Molette + glisser-déposer
- 🌙 **Mode sombre/clair** : Basculer entre les thèmes
- 📋 **Panneau de détails** : Informations complètes au clic
- 🔎 **Recherche** : Filtrer par nom, description ou dirigeant
- 📱 **Responsive** : Adapté à toutes les tailles d'écran

## 📊 Les 5 catégories

| Catégorie | Nombre | Couleur |
|-----------|--------|---------|
| 📰 Médias & Presse | 9 | Cyan |
| 🏛️ Fédérations professionnelles | 6 | Rose |
| 🎓 Anciens auditeurs | 4 | Orange |
| 💡 Think tanks | 2 | Violet |
| 🌐 Écosystèmes IE | 7 | Bleu |

## 📝 Ajouter un nouvel acteur

Modifier le fichier `src/data/actors.js` :

```javascript
{
  id: 'nouvel-acteur',
  name: 'Nom de l\'acteur',
  description: 'Description de l\'organisation...',
  employees: 'Nombre de membres',
  president: 'Nom du président',
  year: 'Année de création',
  website: 'https://...',
  social: 'LinkedIn : XXk | X : XXk',
  note: 'Note optionnelle'
}
```

## 📄 Licence

© Augustin de Colnet - Tous droits réservés

**Précisions** : Cette cartographie n'a pas vocation à inclure les formations en IE (EGE, EEIE, Ihedn...), les acteurs régionaux, les CCI, ainsi que les cabinets d'IE (Adit, Forward...).
