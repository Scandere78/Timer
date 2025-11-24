# React - Guide complet

## Table des matières
1. [Qu'est-ce que React ?](#quest-ce-que-react)
2. [Composants](#composants)
3. [JSX](#jsx)
4. [Props](#props)
5. [State (useState)](#state-usestate)
6. [Événements](#événements)
7. [Formulaires](#formulaires)
8. [Listes et keys](#listes-et-keys)
9. [Rendu conditionnel](#rendu-conditionnel)
10. [useEffect](#useeffect)
11. [useRef](#useref)
12. [Composants réutilisables](#composants-réutilisables)

---

## Qu'est-ce que React ?

React est une bibliothèque JavaScript pour créer des interfaces utilisateur. Les concepts clés :

- **Composants** : Morceaux réutilisables d'interface
- **Props** : Données passées aux composants (lecture seule)
- **State** : Données qui peuvent changer
- **Hooks** : Fonctions spéciales (useState, useEffect, etc.)

---

## Composants

Un composant est une fonction qui retourne du JSX (HTML-like).

### Composant de base

```typescript
// Composant simple
export default function Bienvenue() {
  return (
    <div>
      <h1>Bonjour !</h1>
      <p>Bienvenue sur mon site</p>
    </div>
  );
}
```

### Composant avec variables

```typescript
export default function Profile() {
  const nom = "Jean";
  const age = 30;
  const isAdult = age >= 18;

  return (
    <div>
      <h1>Profil de {nom}</h1>
      <p>Âge: {age} ans</p>
      <p>Majeur: {isAdult ? "Oui" : "Non"}</p>
    </div>
  );
}
```

### Importer et utiliser un composant

```typescript
// components/Button.tsx
export default function Button() {
  return <button>Cliquez-moi</button>;
}

// app/page.tsx
import Button from '@/components/Button';

export default function Home() {
  return (
    <div>
      <h1>Ma page</h1>
      <Button />
      <Button />
      <Button />
    </div>
  );
}
```

---

## JSX

JSX ressemble à du HTML mais c'est du JavaScript.

### Règles importantes

```typescript
// ✅ Un seul élément parent
export default function Bon() {
  return (
    <div>
      <h1>Titre</h1>
      <p>Texte</p>
    </div>
  );
}

// ❌ Plusieurs éléments sans parent
export default function Mauvais() {
  return (
    <h1>Titre</h1>
    <p>Texte</p>
  );
}

// ✅ Fragment pour éviter un div inutile
export default function AvecFragment() {
  return (
    <>
      <h1>Titre</h1>
      <p>Texte</p>
    </>
  );
}
```

### Différences HTML vs JSX

```typescript
export default function Differences() {
  return (
    <div>
      {/* Commentaire en JSX */}

      {/* className au lieu de class */}
      <div className="container">

      {/* htmlFor au lieu de for */}
      <label htmlFor="nom">Nom:</label>
      <input id="nom" type="text" />

      {/* onClick au lieu de onclick */}
      <button onClick={() => alert('Cliqué!')}>
        Cliquer
      </button>

      {/* Style avec objet */}
      <div style={{ color: 'red', fontSize: '20px' }}>
        Texte rouge
      </div>
    </div>
  );
}
```

### Insérer du JavaScript

```typescript
export default function Variables() {
  const nom = "Marie";
  const nombres = [1, 2, 3];
  const double = (x: number) => x * 2;

  return (
    <div>
      {/* Variable */}
      <p>Bonjour {nom}</p>

      {/* Expression */}
      <p>2 + 2 = {2 + 2}</p>

      {/* Fonction */}
      <p>Double de 5: {double(5)}</p>

      {/* Ternaire */}
      <p>{nombres.length > 0 ? "Liste pleine" : "Liste vide"}</p>
    </div>
  );
}
```

---

## Props

Les props permettent de passer des données aux composants.

### Props simples

```typescript
// components/Greeting.tsx
interface GreetingProps {
  nom: string;
  age: number;
}

export default function Greeting({ nom, age }: GreetingProps) {
  return (
    <div>
      <h1>Bonjour {nom} !</h1>
      <p>Vous avez {age} ans</p>
    </div>
  );
}

// Utilisation
<Greeting nom="Jean" age={30} />
<Greeting nom="Marie" age={25} />
```

### Props avec valeurs par défaut

```typescript
interface ButtonProps {
  texte: string;
  couleur?: string;  // Optionnel
  disabled?: boolean;  // Optionnel
}

export default function Button({
  texte,
  couleur = "blue",  // Valeur par défaut
  disabled = false   // Valeur par défaut
}: ButtonProps) {
  return (
    <button
      className={`bg-${couleur}-500`}
      disabled={disabled}
    >
      {texte}
    </button>
  );
}

// Utilisation
<Button texte="OK" />                      // couleur=blue, disabled=false
<Button texte="Annuler" couleur="red" />   // couleur=red, disabled=false
<Button texte="Envoyer" disabled={true} /> // couleur=blue, disabled=true
```

### Props children

```typescript
// components/Card.tsx
interface CardProps {
  children: React.ReactNode;
  titre?: string;
}

export default function Card({ children, titre }: CardProps) {
  return (
    <div className="border rounded p-4">
      {titre && <h2 className="font-bold mb-2">{titre}</h2>}
      {children}
    </div>
  );
}

// Utilisation
<Card titre="Mon titre">
  <p>Du texte</p>
  <button>Un bouton</button>
  <img src="/image.jpg" />
</Card>
```

### Props de fonction (callbacks)

```typescript
// components/Button.tsx
interface ButtonProps {
  texte: string;
  onClick: () => void;
}

export default function Button({ texte, onClick }: ButtonProps) {
  return (
    <button onClick={onClick}>
      {texte}
    </button>
  );
}

// Utilisation
<Button
  texte="Cliquez-moi"
  onClick={() => alert('Bouton cliqué!')}
/>
```

---

## State (useState)

Le state permet de gérer des données qui changent dans le temps.

### Concept de base

```typescript
'use client';

import { useState } from 'react';

export default function Compteur() {
  // [variable, fonctionPourModifier] = useState(valeurInitiale)
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Compteur: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        +1
      </button>
    </div>
  );
}
```

### Différents types de state

```typescript
'use client';

import { useState } from 'react';

export default function Exemples() {
  // Number
  const [age, setAge] = useState(25);

  // String
  const [nom, setNom] = useState("");

  // Boolean
  const [estVisible, setEstVisible] = useState(false);

  // Array
  const [items, setItems] = useState<string[]>([]);

  // Object
  const [user, setUser] = useState({
    nom: "Jean",
    age: 30
  });

  return (
    <div>
      {/* Number */}
      <button onClick={() => setAge(age + 1)}>
        Âge: {age}
      </button>

      {/* String */}
      <input
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      {/* Boolean */}
      <button onClick={() => setEstVisible(!estVisible)}>
        {estVisible ? "Cacher" : "Afficher"}
      </button>

      {/* Array - Ajouter un élément */}
      <button onClick={() => setItems([...items, "nouvel item"])}>
        Ajouter
      </button>

      {/* Object - Modifier une propriété */}
      <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
        Anniversaire
      </button>
    </div>
  );
}
```

### Mettre à jour un tableau

```typescript
'use client';

import { useState } from 'react';

export default function ListeTaches() {
  const [taches, setTaches] = useState<string[]>([]);
  const [nouvelleTache, setNouvelleTache] = useState("");

  // Ajouter
  const ajouter = () => {
    setTaches([...taches, nouvelleTache]);
    setNouvelleTache("");
  };

  // Supprimer
  const supprimer = (index: number) => {
    setTaches(taches.filter((_, i) => i !== index));
  };

  // Modifier
  const modifier = (index: number, nouvelleValeur: string) => {
    const nouveauxTaches = [...taches];
    nouveauxTaches[index] = nouvelleValeur;
    setTaches(nouveauxTaches);
  };

  return (
    <div>
      <input
        value={nouvelleTache}
        onChange={(e) => setNouvelleTache(e.target.value)}
      />
      <button onClick={ajouter}>Ajouter</button>

      <ul>
        {taches.map((tache, index) => (
          <li key={index}>
            {tache}
            <button onClick={() => supprimer(index)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Mettre à jour un objet

```typescript
'use client';

import { useState } from 'react';

interface Utilisateur {
  nom: string;
  email: string;
  age: number;
}

export default function ProfilUtilisateur() {
  const [user, setUser] = useState<Utilisateur>({
    nom: "Jean",
    email: "jean@example.com",
    age: 30
  });

  // Modifier une seule propriété
  const changerNom = (nouveauNom: string) => {
    setUser({ ...user, nom: nouveauNom });
  };

  const changerEmail = (nouvelEmail: string) => {
    setUser({ ...user, email: nouvelEmail });
  };

  const incrementerAge = () => {
    setUser({ ...user, age: user.age + 1 });
  };

  return (
    <div>
      <input
        value={user.nom}
        onChange={(e) => changerNom(e.target.value)}
      />
      <input
        value={user.email}
        onChange={(e) => changerEmail(e.target.value)}
      />
      <button onClick={incrementerAge}>
        Âge: {user.age}
      </button>
    </div>
  );
}
```

---

## Événements

### Événements courants

```typescript
'use client';

export default function Evenements() {
  // Click
  const handleClick = () => {
    console.log("Cliqué!");
  };

  // Double click
  const handleDoubleClick = () => {
    console.log("Double-cliqué!");
  };

  // Mouse enter/leave
  const handleMouseEnter = () => {
    console.log("Souris entrée");
  };

  const handleMouseLeave = () => {
    console.log("Souris sortie");
  };

  // Key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    console.log("Touche pressée:", e.key);
  };

  // Focus/Blur
  const handleFocus = () => {
    console.log("Input focus");
  };

  const handleBlur = () => {
    console.log("Input perdu le focus");
  };

  return (
    <div>
      <button onClick={handleClick}>Click</button>
      <button onDoubleClick={handleDoubleClick}>Double Click</button>
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        Passe la souris ici
      </div>
      <input
        onKeyPress={handleKeyPress}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
    </div>
  );
}
```

### Événements avec paramètres

```typescript
'use client';

export default function AvecParametres() {
  const afficherMessage = (message: string) => {
    alert(message);
  };

  const calculer = (a: number, b: number) => {
    console.log(a + b);
  };

  return (
    <div>
      {/* Fonction fléchée pour passer des paramètres */}
      <button onClick={() => afficherMessage("Bonjour!")}>
        Dire bonjour
      </button>

      <button onClick={() => afficherMessage("Au revoir!")}>
        Dire au revoir
      </button>

      <button onClick={() => calculer(5, 3)}>
        Calculer 5 + 3
      </button>
    </div>
  );
}
```

---

## Formulaires

### Formulaire simple

```typescript
'use client';

import { useState } from 'react';

export default function FormulaireSimple() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Important! Empêche le rechargement
    console.log("Nom:", nom);
    console.log("Email:", email);

    // Réinitialiser
    setNom("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label>Nom:</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className="border px-2 py-1"
        />
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border px-2 py-1"
        />
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2">
        Envoyer
      </button>
    </form>
  );
}
```

### Formulaire avec validation

```typescript
'use client';

import { useState } from 'react';

export default function FormulaireValidation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreurs, setErreurs] = useState<string[]>([]);

  const valider = (): boolean => {
    const newErreurs: string[] = [];

    if (email.length === 0) {
      newErreurs.push("L'email est requis");
    }
    if (!email.includes("@")) {
      newErreurs.push("L'email est invalide");
    }
    if (password.length < 6) {
      newErreurs.push("Le mot de passe doit avoir 6 caractères minimum");
    }

    setErreurs(newErreurs);
    return newErreurs.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (valider()) {
      console.log("Formulaire valide!", { email, password });
      // Envoyer les données...
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {erreurs.length > 0 && (
        <div className="bg-red-100 border border-red-400 p-4">
          {erreurs.map((erreur, index) => (
            <p key={index} className="text-red-700">{erreur}</p>
          ))}
        </div>
      )}

      <div>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label>Mot de passe:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button type="submit">Se connecter</button>
    </form>
  );
}
```

### Checkbox et Radio

```typescript
'use client';

import { useState } from 'react';

export default function CheckboxRadio() {
  const [accepte, setAccepte] = useState(false);
  const [genre, setGenre] = useState("");

  return (
    <div className="space-y-4">
      {/* Checkbox */}
      <label>
        <input
          type="checkbox"
          checked={accepte}
          onChange={(e) => setAccepte(e.target.checked)}
        />
        J'accepte les conditions
      </label>

      {/* Radio buttons */}
      <div>
        <label>
          <input
            type="radio"
            value="homme"
            checked={genre === "homme"}
            onChange={(e) => setGenre(e.target.value)}
          />
          Homme
        </label>
        <label>
          <input
            type="radio"
            value="femme"
            checked={genre === "femme"}
            onChange={(e) => setGenre(e.target.value)}
          />
          Femme
        </label>
      </div>

      <p>Accepté: {accepte ? "Oui" : "Non"}</p>
      <p>Genre: {genre}</p>
    </div>
  );
}
```

---

## Listes et keys

### Afficher une liste

```typescript
export default function ListeProduits() {
  const produits = [
    { id: 1, nom: "Produit 1", prix: 29.99 },
    { id: 2, nom: "Produit 2", prix: 39.99 },
    { id: 3, nom: "Produit 3", prix: 19.99 }
  ];

  return (
    <div>
      {produits.map((produit) => (
        <div key={produit.id}>
          <h3>{produit.nom}</h3>
          <p>{produit.prix}€</p>
        </div>
      ))}
    </div>
  );
}
```

### Importance des keys

```typescript
// ✅ Bon - Utiliser un ID unique
{items.map((item) => (
  <div key={item.id}>{item.nom}</div>
))}

// ⚠️ Acceptable si pas d'ID et liste statique
{items.map((item, index) => (
  <div key={index}>{item.nom}</div>
))}

// ❌ Mauvais - Pas de key
{items.map((item) => (
  <div>{item.nom}</div>
))}
```

### Liste interactive

```typescript
'use client';

import { useState } from 'react';

interface Todo {
  id: number;
  texte: string;
  complete: boolean;
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, texte: "Apprendre React", complete: false },
    { id: 2, texte: "Créer un projet", complete: false }
  ]);

  const toggleComplete = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, complete: !todo.complete }
        : todo
    ));
  };

  const supprimer = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <input
            type="checkbox"
            checked={todo.complete}
            onChange={() => toggleComplete(todo.id)}
          />
          <span style={{
            textDecoration: todo.complete ? 'line-through' : 'none'
          }}>
            {todo.texte}
          </span>
          <button onClick={() => supprimer(todo.id)}>×</button>
        </li>
      ))}
    </ul>
  );
}
```

---

## Rendu conditionnel

### If/Else avec ternaire

```typescript
'use client';

import { useState } from 'react';

export default function Connexion() {
  const [estConnecte, setEstConnecte] = useState(false);

  return (
    <div>
      {estConnecte ? (
        <div>
          <h1>Bienvenue!</h1>
          <button onClick={() => setEstConnecte(false)}>
            Déconnexion
          </button>
        </div>
      ) : (
        <div>
          <h1>Veuillez vous connecter</h1>
          <button onClick={() => setEstConnecte(true)}>
            Connexion
          </button>
        </div>
      )}
    </div>
  );
}
```

### Affichage conditionnel avec &&

```typescript
export default function Messages({ erreur, succes }: {
  erreur?: string;
  succes?: string;
}) {
  return (
    <div>
      {/* Affiche seulement si erreur existe */}
      {erreur && (
        <div className="bg-red-100 text-red-700 p-4">
          {erreur}
        </div>
      )}

      {/* Affiche seulement si succes existe */}
      {succes && (
        <div className="bg-green-100 text-green-700 p-4">
          {succes}
        </div>
      )}
    </div>
  );
}
```

### Plusieurs conditions

```typescript
'use client';

import { useState } from 'react';

type Statut = "chargement" | "succes" | "erreur";

export default function Data() {
  const [statut, setStatut] = useState<Statut>("chargement");

  return (
    <div>
      {statut === "chargement" && <p>Chargement...</p>}
      {statut === "succes" && <p>Données chargées!</p>}
      {statut === "erreur" && <p>Erreur de chargement</p>}

      <button onClick={() => setStatut("chargement")}>Charger</button>
      <button onClick={() => setStatut("succes")}>Succès</button>
      <button onClick={() => setStatut("erreur")}>Erreur</button>
    </div>
  );
}
```

---

## useEffect

useEffect permet d'exécuter du code après le rendu.

### useEffect de base

```typescript
'use client';

import { useState, useEffect } from 'react';

export default function Exemple() {
  const [count, setCount] = useState(0);

  // S'exécute après chaque rendu
  useEffect(() => {
    console.log("Composant rendu!");
  });

  // S'exécute une seule fois au montage
  useEffect(() => {
    console.log("Composant monté!");
  }, []);

  // S'exécute quand count change
  useEffect(() => {
    console.log("Count a changé:", count);
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

### Timer avec useEffect

```typescript
'use client';

import { useState, useEffect } from 'react';

export default function Timer() {
  const [secondes, setSecondes] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondes(s => s + 1);
    }, 1000);

    // Fonction de nettoyage
    return () => clearInterval(interval);
  }, []);

  return <div>Temps: {secondes}s</div>;
}
```

### Fetch de données

```typescript
'use client';

import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Chargement...</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

---

## useRef

useRef permet de garder une référence à un élément DOM ou une valeur.

### Référence DOM

```typescript
'use client';

import { useRef } from 'react';

export default function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus</button>
    </div>
  );
}
```

---

## Composants réutilisables

### Button réutilisable

```typescript
// components/Button.tsx
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false
}: ButtonProps) {
  const baseClasses = "px-4 py-2 rounded font-medium transition-colors";

  const variantClasses = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white",
    danger: "bg-red-500 hover:bg-red-600 text-white"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {children}
    </button>
  );
}

// Utilisation
<Button variant="primary">Enregistrer</Button>
<Button variant="danger">Supprimer</Button>
```

---

## Résumé rapide

```typescript
// Composant
export default function Composant() {
  return <div>Contenu</div>;
}

// Props
function Greeting({ nom }: { nom: string }) {
  return <h1>Bonjour {nom}</h1>;
}

// State
const [count, setCount] = useState(0);

// Événement
<button onClick={() => setCount(count + 1)}>+1</button>

// Liste
{items.map(item => <div key={item.id}>{item.nom}</div>)}

// Conditionnel
{isVisible && <div>Visible</div>}
{isLogged ? <Dashboard /> : <Login />}

// useEffect
useEffect(() => {
  // Code à exécuter
}, []); // [] = une fois au montage
```

---

**Prochaine étape** : Consultez [Next.js](./03-NEXTJS.md) pour apprendre à structurer votre application !
