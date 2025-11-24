# Ressources et outils - Guide complet

## Table des matières
1. [Documentation officielle](#documentation-officielle)
2. [Outils de développement](#outils-de-développement)
3. [Extensions VSCode](#extensions-vscode)
4. [Commandes essentielles](#commandes-essentielles)
5. [Sites et bibliothèques utiles](#sites-et-bibliothèques-utiles)
6. [Apprendre et pratiquer](#apprendre-et-pratiquer)
7. [Communauté et aide](#communauté-et-aide)

---

## Documentation officielle

### Next.js
- **Site officiel** : https://nextjs.org
- **Documentation** : https://nextjs.org/docs
- **Exemples** : https://github.com/vercel/next.js/tree/canary/examples

**Sections importantes :**
- App Router : https://nextjs.org/docs/app
- Routing : https://nextjs.org/docs/app/building-your-application/routing
- Data Fetching : https://nextjs.org/docs/app/building-your-application/data-fetching
- Image Optimization : https://nextjs.org/docs/app/building-your-application/optimizing/images

### React
- **Site officiel** : https://react.dev
- **Documentation** : https://react.dev/learn
- **Référence API** : https://react.dev/reference/react

**Sections importantes :**
- Hooks : https://react.dev/reference/react/hooks
- Components : https://react.dev/reference/react/components
- Quick Start : https://react.dev/learn

### TypeScript
- **Site officiel** : https://www.typescriptlang.org
- **Documentation** : https://www.typescriptlang.org/docs
- **Handbook** : https://www.typescriptlang.org/docs/handbook/intro.html

**Sections importantes :**
- Basic Types : https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
- Narrowing : https://www.typescriptlang.org/docs/handbook/2/narrowing.html
- Generics : https://www.typescriptlang.org/docs/handbook/2/generics.html

### Tailwind CSS
- **Site officiel** : https://tailwindcss.com
- **Documentation** : https://tailwindcss.com/docs
- **Cheat Sheet** : https://nerdcave.com/tailwind-cheat-sheet

**Sections importantes :**
- Installation : https://tailwindcss.com/docs/installation
- Utility-First : https://tailwindcss.com/docs/utility-first
- Responsive Design : https://tailwindcss.com/docs/responsive-design
- Hover/Focus : https://tailwindcss.com/docs/hover-focus-and-other-states

---

## Outils de développement

### Navigateurs

**Chrome DevTools**
- F12 pour ouvrir
- Elements : Inspecter le HTML/CSS
- Console : Voir les logs et erreurs
- Network : Voir les requêtes réseau
- React DevTools : Extension pour React

**Extensions utiles :**
- React Developer Tools
- Redux DevTools (si vous utilisez Redux)
- Tailwind CSS IntelliSense

### Node.js et npm

```bash
# Vérifier les versions installées
node --version
npm --version

# Installer Node.js
# Télécharger depuis https://nodejs.org
# Recommandé: Version LTS (Long Term Support)

# Mettre à jour npm
npm install -g npm@latest
```

### Package Managers

```bash
# npm (installé avec Node.js)
npm install           # Installer les dépendances
npm install package   # Installer un package
npm uninstall package # Désinstaller un package

# pnpm (plus rapide)
npm install -g pnpm
pnpm install

# yarn (alternative)
npm install -g yarn
yarn install
```

---

## Extensions VSCode

### Essentielles

**ES7+ React/Redux/React-Native snippets**
- Raccourcis pour créer des composants rapidement
- `rafce` → React Arrow Function Component Export
- `rfc` → React Function Component

**Tailwind CSS IntelliSense**
- Autocomplétion pour les classes Tailwind
- Aperçu des couleurs
- Suggestions intelligentes

**Prettier - Code formatter**
- Formatage automatique du code
- Configuration : Créer `.prettierrc`
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

**ESLint**
- Détection d'erreurs et de problèmes
- Suggestions de bonnes pratiques
- Déjà configuré avec Next.js

**Auto Rename Tag**
- Renomme automatiquement les balises HTML/JSX
- Gain de temps énorme

**Path Intellisense**
- Autocomplétion pour les chemins de fichiers
- `import Button from '@/components/` → suggestions

### Utiles

**GitLens**
- Informations Git avancées
- Voir qui a modifié chaque ligne
- Historique des modifications

**Error Lens**
- Affiche les erreurs directement dans le code
- Plus visible que les soulignements

**Bracket Pair Colorizer**
- Colore les paires de crochets
- Facilite la lecture du code imbriqué

**Material Icon Theme**
- Icônes pour les fichiers
- Meilleure visibilité dans l'explorateur

**TODO Highlight**
- Met en évidence les commentaires TODO
- `// TODO: Finir cette fonction`

---

## Commandes essentielles

### Next.js

```bash
# Créer un nouveau projet
npx create-next-app@latest mon-projet
cd mon-projet

# Démarrer le serveur de développement
npm run dev
# Ouvre http://localhost:3000

# Construire pour la production
npm run build

# Démarrer en mode production
npm run start

# Vérifier le code (linting)
npm run lint
```

### Git

```bash
# Initialiser un repository
git init

# Ajouter tous les fichiers
git add .

# Créer un commit
git commit -m "Message descriptif"

# Voir le statut
git status

# Voir l'historique
git log

# Créer une branche
git checkout -b ma-branche

# Changer de branche
git checkout main

# Fusionner une branche
git merge ma-branche

# Pousser vers GitHub
git push origin main
```

### npm

```bash
# Installer toutes les dépendances
npm install

# Installer un package
npm install package-name

# Installer en dev dependency
npm install -D package-name

# Désinstaller un package
npm uninstall package-name

# Mettre à jour un package
npm update package-name

# Voir les packages installés
npm list

# Nettoyer le cache
npm cache clean --force
```

---

## Sites et bibliothèques utiles

### Composants UI

**shadcn/ui** - https://ui.shadcn.com
- Composants React + Tailwind
- Copier-coller dans votre projet
- Très personnalisables

**Headless UI** - https://headlessui.com
- Composants accessibles sans style
- Par les créateurs de Tailwind
- Parfait avec Tailwind CSS

**Radix UI** - https://www.radix-ui.com
- Composants accessibles
- Primitives de bas niveau
- Très flexible

**DaisyUI** - https://daisyui.com
- Plugin Tailwind avec composants
- Classes simples pour composants complets
- Thèmes prêts à l'emploi

### Icônes

**Lucide Icons** - https://lucide.dev
```bash
npm install lucide-react
```
```typescript
import { Heart, User, Settings } from 'lucide-react';

<Heart className="w-6 h-6 text-red-500" />
```

**React Icons** - https://react-icons.github.io/react-icons
```bash
npm install react-icons
```
```typescript
import { FaHeart, FaUser } from 'react-icons/fa';

<FaHeart className="text-red-500" />
```

**Heroicons** - https://heroicons.com
```bash
npm install @heroicons/react
```

### Images

**Unsplash** - https://unsplash.com
- Photos gratuites haute qualité
- Utilisation commerciale autorisée

**Pexels** - https://www.pexels.com
- Photos et vidéos gratuites

**Pixabay** - https://pixabay.com
- Images, vidéos, musique

### Polices

**Google Fonts** - https://fonts.google.com
- Polices gratuites
- Facile à intégrer

Next.js avec Google Fonts :
```typescript
import { Inter, Roboto } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function Layout({ children }) {
  return <body className={inter.className}>{children}</body>;
}
```

### Couleurs

**Coolors** - https://coolors.co
- Générateur de palettes de couleurs
- Inspiration pour vos designs

**Tailwind Color Palette** - https://tailwindcolor.com
- Explorer les couleurs Tailwind
- Créer des palettes personnalisées

### Outils de design

**Figma** - https://www.figma.com
- Design d'interface
- Gratuit pour usage personnel
- Collaboration en temps réel

**Excalidraw** - https://excalidraw.com
- Dessiner des diagrammes
- Style dessiné à la main
- Parfait pour wireframes

---

## Apprendre et pratiquer

### Tutoriels interactifs

**Next.js Learn** - https://nextjs.org/learn
- Tutoriel officiel Next.js
- Projet complet étape par étape
- Gratuit

**React Tutorial** - https://react.dev/learn/tutorial-tic-tac-toe
- Tutoriel officiel React
- Créer un jeu de morpion
- Concepts de base

**TypeScript Playground** - https://www.typescriptlang.org/play
- Tester TypeScript dans le navigateur
- Voir la compilation en temps réel

**Tailwind Play** - https://play.tailwindcss.com
- Tester Tailwind dans le navigateur
- Partager des snippets

### Challenges et exercices

**Frontend Mentor** - https://www.frontendmentor.io
- Défis de design réels
- Du débutant à l'expert
- Designs fournis (Figma)

**Codewars** - https://www.codewars.com
- Exercices de programmation
- TypeScript/JavaScript
- Système de progression

**LeetCode** - https://leetcode.com
- Problèmes algorithmiques
- Préparer les entretiens
- JavaScript/TypeScript

### Chaînes YouTube

**Web Dev Simplified** - https://www.youtube.com/@WebDevSimplified
- Tutoriels React, Next.js
- Explications claires
- Anglais

**Traversy Media** - https://www.youtube.com/@TraversyMedia
- Tutoriels complets
- Projets réels
- Anglais

**The Net Ninja** - https://www.youtube.com/@NetNinja
- Séries complètes
- Next.js, React, TypeScript
- Anglais

---

## Communauté et aide

### Forums et discussion

**Stack Overflow** - https://stackoverflow.com
- Questions/Réponses
- Tag : `next.js`, `reactjs`, `tailwindcss`
- Chercher avant de poster

**Reddit**
- r/nextjs - https://www.reddit.com/r/nextjs
- r/reactjs - https://www.reddit.com/r/reactjs
- r/typescript - https://www.reddit.com/r/typescript

**Discord**
- Next.js Discord : https://nextjs.org/discord
- Reactiflux (React) : https://www.reactiflux.com

### GitHub

**Next.js Examples** - https://github.com/vercel/next.js/tree/canary/examples
- Exemples officiels
- Code source complet
- Tous les use cases

**Awesome Next.js** - https://github.com/unicodeveloper/awesome-nextjs
- Liste de ressources
- Plugins, articles, tutoriels

### Blogs et articles

**Vercel Blog** - https://vercel.com/blog
- Articles sur Next.js
- Nouveautés et best practices

**React Blog** - https://react.dev/blog
- Annonces officielles React
- Nouvelles fonctionnalités

**Dev.to** - https://dev.to
- Articles de la communauté
- Tutoriels et guides

---

## Raccourcis VSCode

### Navigation
- `Ctrl + P` : Ouvrir un fichier rapidement
- `Ctrl + Shift + P` : Palette de commandes
- `Ctrl + B` : Toggle sidebar
- `Ctrl + \`` : Toggle terminal

### Édition
- `Ctrl + D` : Sélectionner occurrence suivante
- `Alt + Click` : Multi-curseur
- `Ctrl + /` : Commenter/décommenter
- `Alt + ↑/↓` : Déplacer ligne
- `Shift + Alt + ↑/↓` : Dupliquer ligne

### Recherche
- `Ctrl + F` : Rechercher dans le fichier
- `Ctrl + Shift + F` : Rechercher dans le projet
- `Ctrl + H` : Remplacer

### Formatage
- `Shift + Alt + F` : Formatter le document
- `Ctrl + K, Ctrl + F` : Formatter la sélection

---

## Checklist de démarrage projet

### Configuration initiale
- [ ] Installer Node.js (LTS)
- [ ] Installer VSCode
- [ ] Installer Git
- [ ] Créer compte GitHub

### Extensions VSCode
- [ ] ES7+ React snippets
- [ ] Tailwind CSS IntelliSense
- [ ] Prettier
- [ ] ESLint
- [ ] Auto Rename Tag

### Premier projet
- [ ] Créer projet Next.js
- [ ] Lancer `npm run dev`
- [ ] Modifier `app/page.tsx`
- [ ] Voir les changements en temps réel
- [ ] Créer premier composant
- [ ] Utiliser Tailwind CSS

---

## Templates de démarrage

### package.json minimal

```json
{
  "name": "mon-projet",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {
    "@types/node": "latest",
    "@types/react": "latest",
    "@types/react-dom": "latest",
    "typescript": "latest",
    "tailwindcss": "latest",
    "eslint": "latest",
    "eslint-config-next": "latest"
  }
}
```

### .gitignore

```
# Dépendances
node_modules/
/.pnp
.pnp.js

# Testing
/coverage

# Next.js
/.next/
/out/

# Production
/build

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env*.local
.env

# Vercel
.vercel

# Typescript
*.tsbuildinfo
next-env.d.ts
```

---

## Aide rapide

### Erreurs courantes

**"Module not found"**
```bash
npm install
# ou
rm -rf node_modules package-lock.json
npm install
```

**"Port 3000 already in use"**
```bash
# Tuer le processus sur le port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill
```

**Erreurs TypeScript**
```bash
# Reconstruire les types
rm -rf .next
npm run dev
```

---

**Conseil final** : Bookmark cette page et revenez-y régulièrement. Vous n'avez pas besoin de tout mémoriser, juste de savoir où chercher !
