# TypeScript - Guide complet

## Table des matières
1. [Qu'est-ce que TypeScript ?](#quest-ce-que-typescript)
2. [Types de base](#types-de-base)
3. [Interfaces](#interfaces)
4. [Types personnalisés](#types-personnalisés)
5. [Types pour React](#types-pour-react)
6. [Bonnes pratiques](#bonnes-pratiques)

---

## Qu'est-ce que TypeScript ?

TypeScript est JavaScript avec des **types**. Il vous aide à :
- Éviter les erreurs avant l'exécution
- Avoir de l'autocomplétion intelligente
- Documenter votre code automatiquement
- Refactoriser en toute sécurité

```typescript
// JavaScript - Pas d'erreur détectée
let age = 25;
age = "vingt-cinq"; // ❌ Erreur logique non détectée

// TypeScript - Erreur détectée immédiatement
let age: number = 25;
age = "vingt-cinq"; // ✅ Erreur: Type 'string' is not assignable to type 'number'
```

---

## Types de base

### 1. Les types primitifs

```typescript
// String - Texte
let nom: string = "Jean";
let prenom: string = 'Marie';
let message: string = `Bonjour ${nom}`; // Template string

// Number - Nombres (entiers et décimaux)
let age: number = 25;
let prix: number = 19.99;
let temperature: number = -5;

// Boolean - Vrai ou Faux
let estActif: boolean = true;
let estConnecte: boolean = false;
let estMajeur: boolean = age >= 18;

// Null et Undefined
let valeurInconnue: null = null;
let valeurNonDefinie: undefined = undefined;
```

### 2. Arrays (Tableaux)

```typescript
// Tableau de nombres
let nombres: number[] = [1, 2, 3, 4, 5];
let scores: Array<number> = [10, 20, 30];

// Tableau de strings
let noms: string[] = ["Jean", "Marie", "Paul"];
let couleurs: Array<string> = ["rouge", "bleu", "vert"];

// Tableau de booleans
let reponses: boolean[] = [true, false, true];

// Tableau d'objets (voir plus bas)
let utilisateurs: { nom: string; age: number }[] = [
  { nom: "Jean", age: 30 },
  { nom: "Marie", age: 25 }
];

// Méthodes utiles des tableaux
nombres.push(6);              // Ajouter à la fin
nombres.pop();                // Retirer le dernier
nombres.length;               // Nombre d'éléments
nombres.includes(3);          // Vérifier si contient
```

### 3. Objects (Objets)

```typescript
// Objet simple
let personne: {
  nom: string;
  age: number;
  email: string;
} = {
  nom: "Jean",
  age: 30,
  email: "jean@example.com"
};

// Objet avec propriété optionnelle
let utilisateur: {
  nom: string;
  age: number;
  telephone?: string; // ? = optionnel
} = {
  nom: "Marie",
  age: 25
  // telephone n'est pas obligatoire
};

// Objet avec méthode
let calculatrice: {
  valeur: number;
  ajouter: (x: number) => number;
} = {
  valeur: 0,
  ajouter: function(x: number) {
    return this.valeur + x;
  }
};
```

### 4. Types spéciaux

```typescript
// Any - À éviter ! (accepte n'importe quel type)
let variable: any = "texte";
variable = 123;        // Pas d'erreur
variable = true;       // Pas d'erreur

// Unknown - Plus sûr que any
let donnee: unknown = "texte";
// if (typeof donnee === "string") {
//   donnee.toUpperCase(); // OK seulement après vérification
// }

// Void - Aucune valeur de retour
function afficher(message: string): void {
  console.log(message);
  // Ne retourne rien
}

// Never - Ne retourne jamais
function erreur(message: string): never {
  throw new Error(message);
}
```

---

## Interfaces

Les interfaces définissent la structure d'un objet.

### 1. Interface de base

```typescript
// Définir une interface
interface Utilisateur {
  id: number;
  nom: string;
  email: string;
  age: number;
}

// Utiliser l'interface
const user1: Utilisateur = {
  id: 1,
  nom: "Jean",
  email: "jean@example.com",
  age: 30
};

const user2: Utilisateur = {
  id: 2,
  nom: "Marie",
  email: "marie@example.com",
  age: 25
};
```

### 2. Propriétés optionnelles

```typescript
interface Produit {
  id: number;
  nom: string;
  prix: number;
  description?: string;    // Optionnel
  image?: string;          // Optionnel
  enStock?: boolean;       // Optionnel
}

// Valide - description non fournie
const produit1: Produit = {
  id: 1,
  nom: "Ordinateur",
  prix: 999
};

// Valide - avec description
const produit2: Produit = {
  id: 2,
  nom: "Souris",
  prix: 29,
  description: "Souris sans fil"
};
```

### 3. Propriétés en lecture seule

```typescript
interface Configuration {
  readonly apiUrl: string;
  readonly timeout: number;
}

const config: Configuration = {
  apiUrl: "https://api.example.com",
  timeout: 5000
};

// config.apiUrl = "autre url"; // ❌ Erreur: readonly
```

### 4. Interfaces avec méthodes

```typescript
interface Calculatrice {
  valeur: number;
  ajouter: (x: number) => number;
  soustraire: (x: number) => number;
  reset: () => void;
}

const calc: Calculatrice = {
  valeur: 0,
  ajouter(x) {
    this.valeur += x;
    return this.valeur;
  },
  soustraire(x) {
    this.valeur -= x;
    return this.valeur;
  },
  reset() {
    this.valeur = 0;
  }
};
```

### 5. Étendre une interface

```typescript
interface Animal {
  nom: string;
  age: number;
}

// Étendre Animal avec de nouvelles propriétés
interface Chien extends Animal {
  race: string;
  aboyer: () => void;
}

const monChien: Chien = {
  nom: "Rex",
  age: 5,
  race: "Labrador",
  aboyer() {
    console.log("Wouaf!");
  }
};
```

---

## Types personnalisés

### 1. Type Alias

```typescript
// Type simple
type ID = string | number;  // Peut être string OU number

let userId: ID = 123;
let productId: ID = "abc-123";

// Type pour un objet
type Point = {
  x: number;
  y: number;
};

const point: Point = { x: 10, y: 20 };
```

### 2. Union Types (OU)

```typescript
// Peut être l'un OU l'autre
type Statut = "actif" | "inactif" | "en attente";

let statut: Statut = "actif";     // ✅ OK
// statut = "termine";             // ❌ Erreur

type Resultat = number | string;

let score: Resultat = 100;        // ✅ OK
score = "A+";                     // ✅ OK
// score = true;                   // ❌ Erreur
```

### 3. Literal Types

```typescript
// Valeurs exactes uniquement
type Direction = "haut" | "bas" | "gauche" | "droite";
type DiceValue = 1 | 2 | 3 | 4 | 5 | 6;

let deplacement: Direction = "haut";    // ✅ OK
// deplacement = "diagonal";            // ❌ Erreur

let de: DiceValue = 6;                  // ✅ OK
// de = 7;                               // ❌ Erreur
```

### 4. Intersection Types (ET)

```typescript
type Horodatage = {
  createdAt: Date;
  updatedAt: Date;
};

type Utilisateur = {
  id: number;
  nom: string;
};

// Combine les deux types
type UtilisateurAvecDates = Utilisateur & Horodatage;

const user: UtilisateurAvecDates = {
  id: 1,
  nom: "Jean",
  createdAt: new Date(),
  updatedAt: new Date()
};
```

### 5. Type Guards (vérification de type)

```typescript
type Chat = { miauler: () => void };
type Chien = { aboyer: () => void };

type Animal = Chat | Chien;

function faireDuBruit(animal: Animal) {
  // Vérifier le type avant d'utiliser
  if ("miauler" in animal) {
    animal.miauler();
  } else {
    animal.aboyer();
  }
}
```

---

## Types pour React

### 1. Props de composant

```typescript
// Interface pour les props
interface ButtonProps {
  texte: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
}

export default function Button({
  texte,
  onClick,
  disabled = false,
  variant = "primary"
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={variant === "primary" ? "bg-blue-500" : "bg-gray-500"}
    >
      {texte}
    </button>
  );
}
```

### 2. Props avec children

```typescript
interface CardProps {
  children: React.ReactNode;
  titre?: string;
  className?: string;
}

export default function Card({ children, titre, className }: CardProps) {
  return (
    <div className={className}>
      {titre && <h2>{titre}</h2>}
      {children}
    </div>
  );
}
```

### 3. Types pour les événements

```typescript
'use client';

import { useState } from 'react';

export default function Formulaire() {
  const [texte, setTexte] = useState("");

  // Event handler pour input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTexte(e.target.value);
  };

  // Event handler pour form submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(texte);
  };

  // Event handler pour button click
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Cliqué!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" onChange={handleChange} />
      <button onClick={handleClick}>Envoyer</button>
    </form>
  );
}
```

### 4. Types pour useState

```typescript
'use client';

import { useState } from 'react';

export default function Exemple() {
  // Type inféré automatiquement
  const [count, setCount] = useState(0); // number
  const [nom, setNom] = useState(""); // string

  // Type explicite
  const [user, setUser] = useState<{ nom: string; age: number } | null>(null);

  // Avec interface
  interface Utilisateur {
    id: number;
    nom: string;
  }

  const [utilisateur, setUtilisateur] = useState<Utilisateur | null>(null);

  // Array typé
  const [items, setItems] = useState<string[]>([]);

  return <div>Exemple</div>;
}
```

### 5. Types pour useRef

```typescript
'use client';

import { useRef } from 'react';

export default function Exemple() {
  // Référence vers un élément DOM
  const inputRef = useRef<HTMLInputElement>(null);
  const divRef = useRef<HTMLDivElement>(null);

  const focusInput = () => {
    inputRef.current?.focus(); // ? vérifie si null
  };

  return (
    <div ref={divRef}>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus</button>
    </div>
  );
}
```

### 6. Types pour les listes

```typescript
interface Produit {
  id: number;
  nom: string;
  prix: number;
}

export default function ListeProduits() {
  const produits: Produit[] = [
    { id: 1, nom: "Produit 1", prix: 29.99 },
    { id: 2, nom: "Produit 2", prix: 39.99 },
    { id: 3, nom: "Produit 3", prix: 19.99 }
  ];

  return (
    <div>
      {produits.map((produit: Produit) => (
        <div key={produit.id}>
          <h3>{produit.nom}</h3>
          <p>{produit.prix}€</p>
        </div>
      ))}
    </div>
  );
}
```

---

## Bonnes pratiques

### 1. Toujours typer les fonctions

```typescript
// ✅ Bon
function additionner(a: number, b: number): number {
  return a + b;
}

// ❌ Mauvais
function additionner(a, b) {
  return a + b;
}
```

### 2. Utiliser des interfaces pour les objets complexes

```typescript
// ✅ Bon
interface Utilisateur {
  id: number;
  nom: string;
  email: string;
}

function afficherUtilisateur(user: Utilisateur) {
  console.log(user.nom);
}

// ❌ Mauvais
function afficherUtilisateur(user: any) {
  console.log(user.nom);
}
```

### 3. Éviter 'any'

```typescript
// ❌ Mauvais - any désactive TypeScript
let data: any = fetchData();

// ✅ Bon - Définir le type attendu
interface ApiResponse {
  data: string[];
  status: number;
}

let data: ApiResponse = fetchData();
```

### 4. Propriétés optionnelles vs undefined

```typescript
// ✅ Bon - Optionnel avec ?
interface Config {
  timeout?: number;
}

// ❌ Moins bon - undefined explicite
interface Config {
  timeout: number | undefined;
}
```

### 5. Réutiliser les types

```typescript
// ✅ Bon - Définir une fois, utiliser partout
interface Utilisateur {
  id: number;
  nom: string;
}

function creerUtilisateur(data: Utilisateur): Utilisateur {
  return data;
}

function afficherUtilisateur(user: Utilisateur): void {
  console.log(user.nom);
}

// ❌ Mauvais - Redéfinir à chaque fois
function creerUtilisateur(data: { id: number; nom: string }) {
  return data;
}
```

---

## Résumé rapide

```typescript
// Types de base
let texte: string = "hello";
let nombre: number = 42;
let vrai: boolean = true;
let liste: number[] = [1, 2, 3];

// Interface
interface User {
  nom: string;
  age: number;
  email?: string;  // optionnel
}

// Type
type ID = string | number;
type Statut = "actif" | "inactif";

// Props React
interface Props {
  titre: string;
  onClick: () => void;
  children?: React.ReactNode;
}

// Event handlers
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {};
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {};

// useState
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);
```

---

## Exercices pratiques

### Exercice 1 - Types de base
Créez des variables typées pour :
- Votre nom (string)
- Votre âge (number)
- Si vous êtes étudiant (boolean)
- Vos hobbies (array de strings)

### Exercice 2 - Interface
Créez une interface `Produit` avec :
- id (number)
- nom (string)
- prix (number)
- description (optionnel, string)

### Exercice 3 - Composant React
Créez un composant Button avec des props typées :
- texte (string)
- onClick (function)
- disabled (optionnel, boolean)

---

**Conseil** : TypeScript peut sembler complexe au début, mais c'est votre meilleur allié pour écrire du code sans bugs ! Pratiquez régulièrement et les types deviendront naturels.
