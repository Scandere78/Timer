# Tailwind CSS - Guide complet

## Table des matières
1. [Concept de Tailwind](#concept-de-tailwind)
2. [Layout](#layout)
3. [Espacement](#espacement)
4. [Couleurs](#couleurs)
5. [Typographie](#typographie)
6. [Dimensions](#dimensions)
7. [Positionnement](#positionnement)
8. [Bordures et arrondis](#bordures-et-arrondis)
9. [Ombres et effets](#ombres-et-effets)
10. [Responsive Design](#responsive-design)
11. [Hover et States](#hover-et-states)
12. [Transitions](#transitions)
13. [Exemples pratiques](#exemples-pratiques)

---

## Concept de Tailwind

Tailwind utilise des **classes utilitaires** directement dans le HTML.
Au lieu de créer des classes CSS personnalisées, vous combinez des classes existantes.

### Comparaison

```css
/* CSS classique */
.button {
  background-color: blue;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
}
```

```typescript
// Tailwind
<button className="bg-blue-500 text-white px-4 py-2 rounded">
  Bouton
</button>
```

### Système d'espacement

Tailwind utilise un système basé sur `0.25rem` (4px) :

```
0   → 0px
1   → 0.25rem (4px)
2   → 0.5rem (8px)
3   → 0.75rem (12px)
4   → 1rem (16px)
6   → 1.5rem (24px)
8   → 2rem (32px)
12  → 3rem (48px)
16  → 4rem (64px)
```

---

## Layout

### Flexbox

```typescript
// Container flex de base
<div className="flex">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

// Direction
<div className="flex flex-row">Horizontal (défaut)</div>
<div className="flex flex-col">Vertical</div>
<div className="flex flex-row-reverse">Horizontal inversé</div>
<div className="flex flex-col-reverse">Vertical inversé</div>

// Justification (axe principal)
<div className="flex justify-start">Au début</div>
<div className="flex justify-center">Centré</div>
<div className="flex justify-end">À la fin</div>
<div className="flex justify-between">Espace entre</div>
<div className="flex justify-around">Espace autour</div>
<div className="flex justify-evenly">Espace égal</div>

// Alignement (axe secondaire)
<div className="flex items-start">En haut</div>
<div className="flex items-center">Centré</div>
<div className="flex items-end">En bas</div>
<div className="flex items-stretch">Étiré</div>

// Centrage parfait
<div className="flex justify-center items-center">
  <p>Centré horizontal et vertical</p>
</div>

// Wrap (retour à la ligne)
<div className="flex flex-wrap">Les items passent à la ligne</div>
<div className="flex flex-nowrap">Pas de retour à la ligne</div>

// Gap (espace entre items)
<div className="flex gap-1">Petit espace (4px)</div>
<div className="flex gap-2">Espace (8px)</div>
<div className="flex gap-4">Espace moyen (16px)</div>
<div className="flex gap-8">Grand espace (32px)</div>
<div className="flex gap-x-4 gap-y-2">Espace horizontal et vertical différent</div>
```

### Grid

```typescript
// Grille de base
<div className="grid grid-cols-3 gap-4">
  <div>Colonne 1</div>
  <div>Colonne 2</div>
  <div>Colonne 3</div>
</div>

// Nombre de colonnes
<div className="grid grid-cols-1">1 colonne</div>
<div className="grid grid-cols-2">2 colonnes</div>
<div className="grid grid-cols-3">3 colonnes</div>
<div className="grid grid-cols-4">4 colonnes</div>
<div className="grid grid-cols-6">6 colonnes</div>

// Colonnes avec largeurs spécifiques
<div className="grid grid-cols-3">
  <div className="col-span-2">2/3 de largeur</div>
  <div className="col-span-1">1/3 de largeur</div>
</div>

// Rangées
<div className="grid grid-rows-3 gap-4">
  <div>Rangée 1</div>
  <div>Rangée 2</div>
  <div>Rangée 3</div>
</div>

// Gap (espace entre items)
<div className="grid grid-cols-3 gap-4">Gap partout</div>
<div className="grid grid-cols-3 gap-x-4 gap-y-2">Gap différent</div>
```

### Container

```typescript
// Container centré avec max-width
<div className="container mx-auto">
  Contenu centré avec marges automatiques
</div>

// Container avec padding
<div className="container mx-auto px-4">
  Contenu avec padding horizontal
</div>
```

---

## Espacement

### Padding (p)

```typescript
// Padding sur tous les côtés
<div className="p-0">Aucun padding</div>
<div className="p-2">padding: 0.5rem (8px)</div>
<div className="p-4">padding: 1rem (16px)</div>
<div className="p-6">padding: 1.5rem (24px)</div>
<div className="p-8">padding: 2rem (32px)</div>

// Padding horizontal (gauche + droite)
<div className="px-4">padding-left et padding-right: 1rem</div>

// Padding vertical (haut + bas)
<div className="py-4">padding-top et padding-bottom: 1rem</div>

// Padding individuel
<div className="pt-4">padding-top: 1rem</div>
<div className="pb-4">padding-bottom: 1rem</div>
<div className="pl-4">padding-left: 1rem</div>
<div className="pr-4">padding-right: 1rem</div>

// Combinaison
<div className="pt-8 px-4 pb-2">
  Top: 2rem, Horizontal: 1rem, Bottom: 0.5rem
</div>
```

### Margin (m)

```typescript
// Margin sur tous les côtés
<div className="m-0">Aucune margin</div>
<div className="m-2">margin: 0.5rem (8px)</div>
<div className="m-4">margin: 1rem (16px)</div>
<div className="m-8">margin: 2rem (32px)</div>

// Margin horizontal (gauche + droite)
<div className="mx-4">margin-left et margin-right: 1rem</div>
<div className="mx-auto">Centrage horizontal (margin: 0 auto)</div>

// Margin vertical (haut + bas)
<div className="my-4">margin-top et margin-bottom: 1rem</div>

// Margin individuelle
<div className="mt-4">margin-top: 1rem</div>
<div className="mb-4">margin-bottom: 1rem</div>
<div className="ml-4">margin-left: 1rem</div>
<div className="mr-4">margin-right: 1rem</div>

// Margin négative
<div className="-mt-4">margin-top: -1rem</div>
<div className="-ml-2">margin-left: -0.5rem</div>
```

### Space (espace entre enfants)

```typescript
// Espace vertical entre enfants
<div className="space-y-2">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  {/* margin-top de 0.5rem entre chaque */}
</div>

<div className="space-y-4">
  <p>Paragraphe 1</p>
  <p>Paragraphe 2</p>
  {/* margin-top de 1rem entre chaque */}
</div>

// Espace horizontal entre enfants
<div className="flex space-x-4">
  <button>Bouton 1</button>
  <button>Bouton 2</button>
  <button>Bouton 3</button>
</div>
```

---

## Couleurs

### Couleurs de texte

```typescript
// Noir et blanc
<p className="text-black">Texte noir</p>
<p className="text-white">Texte blanc</p>

// Gris (100-900)
<p className="text-gray-100">Gris très clair</p>
<p className="text-gray-400">Gris clair</p>
<p className="text-gray-600">Gris moyen</p>
<p className="text-gray-900">Gris très foncé</p>

// Couleurs (100-900)
<p className="text-red-500">Rouge</p>
<p className="text-blue-500">Bleu</p>
<p className="text-green-500">Vert</p>
<p className="text-yellow-500">Jaune</p>
<p className="text-purple-500">Violet</p>
<p className="text-pink-500">Rose</p>
<p className="text-amber-200">Ambre clair</p>

// Intensité
<p className="text-blue-100">Bleu très clair</p>
<p className="text-blue-300">Bleu clair</p>
<p className="text-blue-500">Bleu moyen</p>
<p className="text-blue-700">Bleu foncé</p>
<p className="text-blue-900">Bleu très foncé</p>
```

### Couleurs d'arrière-plan

```typescript
// Même système que les couleurs de texte
<div className="bg-white">Fond blanc</div>
<div className="bg-black">Fond noir</div>
<div className="bg-gray-100">Fond gris clair</div>
<div className="bg-blue-500">Fond bleu</div>
<div className="bg-red-600">Fond rouge foncé</div>
<div className="bg-amber-200">Fond ambre clair</div>

// Dégradés
<div className="bg-gradient-to-r from-blue-500 to-purple-500">
  Dégradé gauche à droite
</div>
<div className="bg-gradient-to-b from-red-500 to-yellow-500">
  Dégradé haut en bas
</div>
```

### Couleurs de bordure

```typescript
<div className="border border-gray-300">Bordure grise</div>
<div className="border border-blue-500">Bordure bleue</div>
<div className="border-2 border-red-500">Bordure rouge épaisse</div>
```

---

## Typographie

### Taille du texte

```typescript
<p className="text-xs">Très petit (0.75rem / 12px)</p>
<p className="text-sm">Petit (0.875rem / 14px)</p>
<p className="text-base">Normal (1rem / 16px)</p>
<p className="text-lg">Grand (1.125rem / 18px)</p>
<p className="text-xl">XL (1.25rem / 20px)</p>
<p className="text-2xl">2XL (1.5rem / 24px)</p>
<p className="text-3xl">3XL (1.875rem / 30px)</p>
<p className="text-4xl">4XL (2.25rem / 36px)</p>
<p className="text-5xl">5XL (3rem / 48px)</p>
<p className="text-6xl">6XL (3.75rem / 60px)</p>
<p className="text-7xl">7XL (4.5rem / 72px)</p>
<p className="text-8xl">8XL (6rem / 96px)</p>
<p className="text-9xl">9XL (8rem / 128px)</p>
```

### Poids de la police

```typescript
<p className="font-thin">Très fin (100)</p>
<p className="font-extralight">Extra léger (200)</p>
<p className="font-light">Léger (300)</p>
<p className="font-normal">Normal (400)</p>
<p className="font-medium">Moyen (500)</p>
<p className="font-semibold">Semi-gras (600)</p>
<p className="font-bold">Gras (700)</p>
<p className="font-extrabold">Extra-gras (800)</p>
<p className="font-black">Noir (900)</p>
```

### Style du texte

```typescript
// Style
<p className="italic">Texte italique</p>
<p className="not-italic">Texte non italique</p>

// Transformation
<p className="uppercase">MAJUSCULES</p>
<p className="lowercase">minuscules</p>
<p className="capitalize">Première Lettre En Majuscule</p>
<p className="normal-case">texte normal</p>

// Décoration
<p className="underline">Souligné</p>
<p className="line-through">Barré</p>
<p className="no-underline">Pas de soulignement</p>
```

### Alignement du texte

```typescript
<p className="text-left">Aligné à gauche</p>
<p className="text-center">Centré</p>
<p className="text-right">Aligné à droite</p>
<p className="text-justify">Justifié</p>
```

### Espacement des lignes

```typescript
<p className="leading-none">Lignes très serrées (1)</p>
<p className="leading-tight">Lignes serrées (1.25)</p>
<p className="leading-snug">Lignes proches (1.375)</p>
<p className="leading-normal">Lignes normales (1.5)</p>
<p className="leading-relaxed">Lignes espacées (1.625)</p>
<p className="leading-loose">Lignes très espacées (2)</p>
```

---

## Dimensions

### Largeur (width)

```typescript
// Largeur en pourcentage
<div className="w-full">width: 100%</div>
<div className="w-1/2">width: 50%</div>
<div className="w-1/3">width: 33.333%</div>
<div className="w-2/3">width: 66.666%</div>
<div className="w-1/4">width: 25%</div>
<div className="w-3/4">width: 75%</div>

// Largeur viewport
<div className="w-screen">width: 100vw</div>

// Largeur fixe (rem)
<div className="w-4">width: 1rem (16px)</div>
<div className="w-8">width: 2rem (32px)</div>
<div className="w-64">width: 16rem (256px)</div>
<div className="w-96">width: 24rem (384px)</div>

// Largeur auto
<div className="w-auto">width: auto</div>

// Max-width
<div className="max-w-xs">max-width: 20rem (320px)</div>
<div className="max-w-sm">max-width: 24rem (384px)</div>
<div className="max-w-md">max-width: 28rem (448px)</div>
<div className="max-w-lg">max-width: 32rem (512px)</div>
<div className="max-w-xl">max-width: 36rem (576px)</div>
<div className="max-w-2xl">max-width: 42rem (672px)</div>
<div className="max-w-full">max-width: 100%</div>

// Min-width
<div className="min-w-0">min-width: 0</div>
<div className="min-w-full">min-width: 100%</div>
```

### Hauteur (height)

```typescript
// Hauteur en pourcentage
<div className="h-full">height: 100%</div>
<div className="h-1/2">height: 50%</div>

// Hauteur viewport
<div className="h-screen">height: 100vh</div>

// Hauteur fixe
<div className="h-4">height: 1rem (16px)</div>
<div className="h-64">height: 16rem (256px)</div>
<div className="h-96">height: 24rem (384px)</div>

// Min et Max height
<div className="min-h-screen">min-height: 100vh</div>
<div className="max-h-screen">max-height: 100vh</div>
```

### Aspect Ratio

```typescript
<div className="aspect-square">Ratio 1:1 (carré)</div>
<div className="aspect-video">Ratio 16:9 (vidéo)</div>

// Exemple avec image
<div className="w-full aspect-video relative">
  <img src="/image.jpg" className="w-full h-full object-cover" />
</div>
```

---

## Positionnement

### Position

```typescript
// Static (défaut)
<div className="static">Position normale</div>

// Relative
<div className="relative">
  Position relative
  <div className="absolute top-0 right-0">Positionné en haut à droite</div>
</div>

// Absolute
<div className="absolute top-0 left-0">Coin supérieur gauche</div>
<div className="absolute top-0 right-0">Coin supérieur droit</div>
<div className="absolute bottom-0 left-0">Coin inférieur gauche</div>
<div className="absolute bottom-0 right-0">Coin inférieur droit</div>

// Fixed (fixe à l'écran)
<div className="fixed top-0 left-0 w-full">Header fixe</div>
<div className="fixed bottom-4 right-4">Bouton flottant</div>

// Sticky
<div className="sticky top-0">Reste en haut au scroll</div>
```

### Position values

```typescript
<div className="top-0">top: 0</div>
<div className="top-4">top: 1rem</div>
<div className="top-1/2">top: 50%</div>
<div className="left-0">left: 0</div>
<div className="right-0">right: 0</div>
<div className="bottom-0">bottom: 0</div>

// Centrage absolu
<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
  Parfaitement centré
</div>
```

### Z-index

```typescript
<div className="z-0">z-index: 0</div>
<div className="z-10">z-index: 10</div>
<div className="z-20">z-index: 20</div>
<div className="z-50">z-index: 50</div>
```

---

## Bordures et arrondis

### Bordures

```typescript
// Bordure de base
<div className="border">Bordure fine (1px)</div>
<div className="border-2">Bordure moyenne (2px)</div>
<div className="border-4">Bordure épaisse (4px)</div>
<div className="border-8">Bordure très épaisse (8px)</div>

// Bordures individuelles
<div className="border-t">Bordure en haut</div>
<div className="border-b">Bordure en bas</div>
<div className="border-l">Bordure à gauche</div>
<div className="border-r">Bordure à droite</div>

// Combinaison
<div className="border-t-2 border-b-4">
  Bordure haut (2px) et bas (4px)
</div>

// Couleur de bordure
<div className="border border-gray-300">Bordure grise</div>
<div className="border-2 border-blue-500">Bordure bleue</div>
```

### Arrondis

```typescript
// Arrondis partout
<div className="rounded-none">Pas d'arrondi (0)</div>
<div className="rounded-sm">Petit arrondi (2px)</div>
<div className="rounded">Arrondi normal (4px)</div>
<div className="rounded-md">Arrondi moyen (6px)</div>
<div className="rounded-lg">Grand arrondi (8px)</div>
<div className="rounded-xl">Très grand arrondi (12px)</div>
<div className="rounded-2xl">Énorme arrondi (16px)</div>
<div className="rounded-3xl">Gigantesque arrondi (24px)</div>
<div className="rounded-full">Complètement rond (cercle)</div>

// Arrondis individuels
<div className="rounded-t-lg">Coins supérieurs arrondis</div>
<div className="rounded-b-lg">Coins inférieurs arrondis</div>
<div className="rounded-l-lg">Coins gauches arrondis</div>
<div className="rounded-r-lg">Coins droits arrondis</div>
<div className="rounded-tl-lg">Coin supérieur gauche</div>
<div className="rounded-tr-lg">Coin supérieur droit</div>
<div className="rounded-bl-lg">Coin inférieur gauche</div>
<div className="rounded-br-lg">Coin inférieur droit</div>
```

---

## Ombres et effets

### Ombres (box-shadow)

```typescript
<div className="shadow-sm">Ombre très légère</div>
<div className="shadow">Ombre légère</div>
<div className="shadow-md">Ombre moyenne</div>
<div className="shadow-lg">Ombre large</div>
<div className="shadow-xl">Ombre extra-large</div>
<div className="shadow-2xl">Ombre très large</div>
<div className="shadow-inner">Ombre intérieure</div>
<div className="shadow-none">Pas d'ombre</div>
```

### Opacité

```typescript
<div className="opacity-0">Invisible (0%)</div>
<div className="opacity-25">25% opaque</div>
<div className="opacity-50">50% opaque</div>
<div className="opacity-75">75% opaque</div>
<div className="opacity-100">Complètement opaque (100%)</div>
```

### Visibilité

```typescript
<div className="visible">Visible</div>
<div className="invisible">Invisible (mais prend de l'espace)</div>
<div className="hidden">Caché (ne prend pas d'espace)</div>
```

### Object Fit (pour images)

```typescript
<img className="object-contain" />  // Contenu dans le cadre
<img className="object-cover" />    // Couvre tout le cadre
<img className="object-fill" />     // Remplit en déformant
<img className="object-none" />     // Taille originale
<img className="object-scale-down" /> // Plus petit entre contain et none
```

---

## Responsive Design

### Breakpoints

```
sm  → ≥640px   (tablette portrait)
md  → ≥768px   (tablette paysage)
lg  → ≥1024px  (ordinateur portable)
xl  → ≥1280px  (desktop)
2xl → ≥1536px  (grand écran)
```

### Exemples

```typescript
// Texte responsive
<p className="text-sm md:text-lg lg:text-2xl">
  Petit sur mobile, grand sur desktop
</p>

// Colonnes responsive
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  1 colonne mobile, 2 tablette, 4 desktop
</div>

// Padding responsive
<div className="p-4 md:p-8 lg:p-12">
  Padding augmente avec la taille d'écran
</div>

// Affichage/masquage
<div className="hidden md:block">
  Caché sur mobile, visible sur tablette et +
</div>

<div className="block md:hidden">
  Visible sur mobile, caché sur tablette et +
</div>

// Flex direction responsive
<div className="flex flex-col md:flex-row">
  Colonne sur mobile, ligne sur tablette et +
</div>

// Largeur responsive
<div className="w-full md:w-1/2 lg:w-1/3">
  100% mobile, 50% tablette, 33% desktop
</div>
```

---

## Hover et States

### Hover (survol souris)

```typescript
// Couleur
<button className="bg-blue-500 hover:bg-blue-700">
  Change de couleur au survol
</button>

// Texte
<a className="text-blue-500 hover:text-blue-700 hover:underline">
  Lien avec changement de couleur et soulignement
</a>

// Ombre
<div className="shadow hover:shadow-lg">
  Ombre augmente au survol
</div>

// Scale
<div className="hover:scale-105 transition">
  Agrandit légèrement au survol
</div>

// Opacité
<img className="opacity-100 hover:opacity-75" />
```

### Focus (focus clavier/souris)

```typescript
<input className="border focus:border-blue-500 focus:ring-2 focus:ring-blue-200" />

<button className="focus:outline-none focus:ring-2 focus:ring-blue-500">
  Bouton avec ring au focus
</button>
```

### Active (clic)

```typescript
<button className="active:scale-95">
  Rétrécit au clic
</button>

<button className="bg-blue-500 active:bg-blue-700">
  Plus foncé au clic
</button>
```

### Disabled

```typescript
<button className="disabled:opacity-50 disabled:cursor-not-allowed">
  Bouton
</button>

<input className="disabled:bg-gray-100" />
```

### Group Hover

```typescript
<div className="group">
  <img className="group-hover:scale-110 transition" />
  <p className="group-hover:text-blue-500">
    Change quand on survole le parent
  </p>
</div>
```

---

## Transitions

### Transition de base

```typescript
// Transition simple
<div className="transition">
  Transition par défaut (150ms)
</div>

// Durée
<div className="transition duration-75">75ms</div>
<div className="transition duration-100">100ms</div>
<div className="transition duration-200">200ms</div>
<div className="transition duration-300">300ms</div>
<div className="transition duration-500">500ms</div>
<div className="transition duration-1000">1000ms</div>

// Propriétés spécifiques
<div className="transition-all">Toutes les propriétés</div>
<div className="transition-colors">Couleurs uniquement</div>
<div className="transition-opacity">Opacité uniquement</div>
<div className="transition-shadow">Ombre uniquement</div>
<div className="transition-transform">Transform uniquement</div>
```

### Transform

```typescript
// Scale (agrandissement)
<div className="scale-50">50%</div>
<div className="scale-100">100% (normal)</div>
<div className="scale-110">110%</div>
<div className="scale-150">150%</div>

// Rotation
<div className="rotate-45">45°</div>
<div className="rotate-90">90°</div>
<div className="rotate-180">180°</div>
<div className="-rotate-45">-45°</div>

// Translation
<div className="translate-x-4">Déplace à droite (1rem)</div>
<div className="-translate-x-4">Déplace à gauche (1rem)</div>
<div className="translate-y-4">Déplace en bas (1rem)</div>
<div className="-translate-y-4">Déplace en haut (1rem)</div>

// Exemples combinés
<button className="transition-all duration-300 hover:scale-110 hover:-translate-y-1">
  Agrandit et monte au survol
</button>

<div className="transition-transform duration-200 hover:rotate-6">
  Tourne légèrement au survol
</div>
```

---

## Exemples pratiques

### Bouton

```typescript
<button className="
  bg-blue-500 hover:bg-blue-600
  text-white font-semibold
  px-6 py-3
  rounded-lg
  shadow-md hover:shadow-lg
  transition-all duration-200
  active:scale-95
">
  Cliquez-moi
</button>
```

### Carte (Card)

```typescript
<div className="
  bg-white
  rounded-lg shadow-lg
  p-6
  hover:shadow-xl
  transition-shadow duration-300
">
  <img
    src="/product.jpg"
    className="w-full h-48 object-cover rounded-md mb-4"
  />
  <h3 className="text-xl font-bold mb-2">Produit</h3>
  <p className="text-gray-600 mb-4">Description du produit</p>
  <button className="
    w-full bg-blue-500 hover:bg-blue-600
    text-white py-2 rounded-md
    transition-colors
  ">
    Acheter
  </button>
</div>
```

### Header/Navigation

```typescript
<header className="bg-black py-4 px-12 sticky top-0 z-50">
  <nav className="flex justify-between items-center">
    <div className="text-white text-2xl font-bold">Logo</div>

    <div className="flex gap-6">
      <a href="#" className="
        text-white hover:text-amber-200
        transition-colors duration-200
      ">
        Accueil
      </a>
      <a href="#" className="
        text-white hover:text-amber-200
        transition-colors duration-200
      ">
        Services
      </a>
      <a href="#" className="
        text-white hover:text-amber-200
        transition-colors duration-200
      ">
        Contact
      </a>
    </div>
  </nav>
</header>
```

### Section Hero

```typescript
<section className="relative h-screen">
  <img
    src="/hero.jpg"
    className="w-full h-full object-cover opacity-50"
  />

  <div className="
    absolute top-1/2 left-1/2
    transform -translate-x-1/2 -translate-y-1/2
    text-center
  ">
    <h1 className="
      text-6xl md:text-7xl lg:text-8xl
      font-bold text-white
      mb-6
    ">
      Titre Principal
    </h1>

    <p className="text-xl text-white mb-8">
      Sous-titre descriptif
    </p>

    <button className="
      bg-amber-200 hover:bg-amber-300
      text-black font-semibold
      px-8 py-3
      rounded-full
      transition-all duration-300
      hover:scale-105
    ">
      En savoir plus
    </button>
  </div>
</section>
```

### Formulaire

```typescript
<form className="max-w-md mx-auto space-y-4">
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Nom
    </label>
    <input
      type="text"
      className="
        w-full px-4 py-2
        border border-gray-300 rounded-lg
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        transition
      "
      placeholder="Votre nom"
    />
  </div>

  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Email
    </label>
    <input
      type="email"
      className="
        w-full px-4 py-2
        border border-gray-300 rounded-lg
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        transition
      "
      placeholder="votre@email.com"
    />
  </div>

  <button className="
    w-full bg-blue-500 hover:bg-blue-600
    text-white font-semibold
    py-3 rounded-lg
    transition-colors
  ">
    Envoyer
  </button>
</form>
```

### Grille de produits

```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {products.map(product => (
    <div key={product.id} className="
      bg-white rounded-lg shadow-md
      hover:shadow-xl
      transition-shadow duration-300
      overflow-hidden
      group
    ">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          className="
            w-full h-full object-cover
            group-hover:scale-110
            transition-transform duration-300
          "
        />
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-500">
            {product.price}€
          </span>
          <button className="
            bg-blue-500 hover:bg-blue-600
            text-white px-4 py-2 rounded-md
            transition-colors
          ">
            Acheter
          </button>
        </div>
      </div>
    </div>
  ))}
</div>
```

---

## Résumé rapide

```typescript
// Layout
<div className="flex justify-center items-center">Centré</div>
<div className="grid grid-cols-3 gap-4">Grille 3 colonnes</div>

// Espacement
<div className="p-4">padding: 1rem</div>
<div className="m-4">margin: 1rem</div>
<div className="px-4 py-2">padding horizontal et vertical</div>

// Couleurs
<div className="bg-blue-500 text-white">Fond bleu, texte blanc</div>

// Typographie
<h1 className="text-4xl font-bold">Titre</h1>
<p className="text-gray-600 leading-relaxed">Texte</p>

// Bordures
<div className="border border-gray-300 rounded-lg">Bordure arrondie</div>

// Responsive
<div className="text-sm md:text-lg lg:text-2xl">Responsive</div>

// Hover
<button className="bg-blue-500 hover:bg-blue-700 transition">
  Bouton
</button>
```

---

**Astuce** : Gardez https://tailwindcss.com/docs ouvert pendant que vous codez pour chercher rapidement les classes dont vous avez besoin !
