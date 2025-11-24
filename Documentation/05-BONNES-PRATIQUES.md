# Bonnes pratiques - Guide complet

## Table des matières
1. [Organisation du code](#organisation-du-code)
2. [Nommage](#nommage)
3. [Structure des composants](#structure-des-composants)
4. [TypeScript](#typescript)
5. [Performance](#performance)
6. [Accessibilité](#accessibilité)
7. [Sécurité](#sécurité)
8. [Git et versioning](#git-et-versioning)

---

## Organisation du code

### Structure des fichiers

```
projet/
├── app/                          # Pages Next.js
│   ├── (auth)/                  # Groupe de routes
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── page.tsx
│
├── components/                   # Composants réutilisables
│   ├── ui/                      # Composants UI génériques
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Input.tsx
│   ├── layout/                  # Composants de layout
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Sidebar.tsx
│   └── features/                # Composants spécifiques
│       ├── ProductCard.tsx
│       └── UserProfile.tsx
│
├── lib/                         # Utilitaires et helpers
│   ├── utils.ts
│   ├── constants.ts
│   └── api.ts
│
├── types/                       # Types TypeScript
│   ├── user.ts
│   ├── product.ts
│   └── index.ts
│
├── hooks/                       # Custom hooks
│   ├── useAuth.ts
│   └── useLocalStorage.ts
│
└── public/                      # Fichiers statiques
    ├── images/
    └── icons/
```

### Organiser les imports

```typescript
// ✅ Bon - Imports groupés et ordonnés
// 1. Imports externes
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// 2. Imports internes
import Button from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';

// 3. Types
import type { User } from '@/types/user';

// 4. Styles
import './styles.css';

export default function Component() {
  // ...
}

// ❌ Mauvais - Imports désordonnés
import './styles.css';
import Button from '@/components/ui/Button';
import { useState } from 'react';
import type { User } from '@/types/user';
```

---

## Nommage

### Conventions générales

```typescript
// ✅ Composants → PascalCase
export default function UserProfile() {}
export default function ProductCard() {}

// ✅ Variables et fonctions → camelCase
const userName = "Jean";
const totalPrice = 100;
function calculateTotal() {}
function getUserById() {}

// ✅ Constantes → UPPER_SNAKE_CASE
const API_URL = "https://api.example.com";
const MAX_ITEMS = 100;
const DEFAULT_TIMEOUT = 5000;

// ✅ Types et Interfaces → PascalCase
interface User {}
type Product = {};

// ✅ Fichiers de composants → PascalCase
Button.tsx
UserProfile.tsx
ProductCard.tsx

// ✅ Autres fichiers → kebab-case
utils.ts
api-client.ts
user-helpers.ts
```

### Noms descriptifs

```typescript
// ❌ Mauvais - Noms vagues
const data = fetchData();
const temp = user.name;
function handle() {}
function doStuff() {}

// ✅ Bon - Noms descriptifs
const userData = fetchUserData();
const userName = user.name;
function handleSubmit() {}
function calculateTotalPrice() {}

// ❌ Mauvais - Abréviations obscures
const usrLst = getUsers();
const prdCnt = products.length;

// ✅ Bon - Noms complets
const userList = getUsers();
const productCount = products.length;
```

### Booleans

```typescript
// ✅ Bon - Préfixe is/has/should/can
const isLoading = true;
const hasError = false;
const shouldRender = true;
const canEdit = false;
const isVisible = true;

// ❌ Mauvais
const loading = true;
const error = false;
```

### Événements

```typescript
// ✅ Bon - Préfixe handle pour les handlers
function handleClick() {}
function handleSubmit() {}
function handleChange() {}

// ✅ Bon - Préfixe on pour les props
interface ButtonProps {
  onClick: () => void;
  onSubmit: () => void;
}
```

---

## Structure des composants

### Ordre dans un composant

```typescript
'use client';

// 1. Imports
import { useState, useEffect } from 'react';
import type { User } from '@/types/user';

// 2. Types/Interfaces
interface Props {
  user: User;
  onUpdate: (user: User) => void;
}

// 3. Composant
export default function UserProfile({ user, onUpdate }: Props) {
  // 4. State
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);

  // 5. Effects
  useEffect(() => {
    console.log('Component mounted');
  }, []);

  // 6. Fonctions
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  // 7. Rendu conditionnel (si complexe)
  if (!user) {
    return <div>Chargement...</div>;
  }

  // 8. Render
  return (
    <div className="user-profile">
      {/* JSX */}
    </div>
  );
}
```

### Composants petits et focalisés

```typescript
// ❌ Mauvais - Composant trop grand
export default function Dashboard() {
  return (
    <div>
      <header>
        <nav>{/* 50 lignes de navigation */}</nav>
      </header>
      <aside>{/* 30 lignes de sidebar */}</aside>
      <main>{/* 100 lignes de contenu */}</main>
      <footer>{/* 20 lignes de footer */}</footer>
    </div>
  );
}

// ✅ Bon - Composants séparés
export default function Dashboard() {
  return (
    <div>
      <Header />
      <Sidebar />
      <MainContent />
      <Footer />
    </div>
  );
}
```

### Extraire la logique complexe

```typescript
// ❌ Mauvais - Logique dans le composant
export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://api.example.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (/* JSX */);
}

// ✅ Bon - Custom hook
function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  return { products, loading, error };
}

export default function ProductList() {
  const { products, loading, error } = useProducts();

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error.message}</div>;

  return (/* JSX */);
}
```

---

## TypeScript

### Toujours typer

```typescript
// ❌ Mauvais
function add(a, b) {
  return a + b;
}

// ✅ Bon
function add(a: number, b: number): number {
  return a + b;
}
```

### Éviter 'any'

```typescript
// ❌ Mauvais
function processData(data: any) {
  return data.value;
}

// ✅ Bon
interface Data {
  value: string;
}

function processData(data: Data): string {
  return data.value;
}

// ✅ Bon - Si vraiment nécessaire, utiliser unknown
function processData(data: unknown) {
  if (typeof data === 'object' && data !== null && 'value' in data) {
    return (data as Data).value;
  }
  throw new Error('Invalid data');
}
```

### Utiliser des types réutilisables

```typescript
// ✅ Bon - Définir dans types/user.ts
export interface User {
  id: number;
  name: string;
  email: string;
}

// Utiliser partout
import type { User } from '@/types/user';

function getUser(): User {
  // ...
}

function updateUser(user: User): void {
  // ...
}
```

### Type Guards

```typescript
// ✅ Bon - Vérifier les types
function isUser(obj: unknown): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'name' in obj &&
    'email' in obj
  );
}

function processUser(data: unknown) {
  if (isUser(data)) {
    console.log(data.name); // TypeScript sait que c'est un User
  }
}
```

---

## Performance

### Mémorisation avec React.memo

```typescript
// ✅ Bon - Évite les re-renders inutiles
import { memo } from 'react';

interface ProductCardProps {
  name: string;
  price: number;
}

const ProductCard = memo(function ProductCard({ name, price }: ProductCardProps) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{price}€</p>
    </div>
  );
});

export default ProductCard;
```

### useMemo et useCallback

```typescript
'use client';

import { useState, useMemo, useCallback } from 'react';

export default function ExpensiveComponent() {
  const [items, setItems] = useState([1, 2, 3, 4, 5]);
  const [filter, setFilter] = useState('');

  // ✅ Bon - Calcul coûteux mémorisé
  const filteredItems = useMemo(() => {
    console.log('Calcul des items filtrés');
    return items.filter(item => item.toString().includes(filter));
  }, [items, filter]);

  // ✅ Bon - Fonction mémorisée
  const handleClick = useCallback(() => {
    console.log('Clicked');
  }, []);

  return (
    <div>
      <input onChange={(e) => setFilter(e.target.value)} />
      {filteredItems.map(item => (
        <div key={item} onClick={handleClick}>{item}</div>
      ))}
    </div>
  );
}
```

### Lazy Loading

```typescript
// ✅ Bon - Charger les composants à la demande
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <div>Chargement...</div>
});

export default function Page() {
  return (
    <div>
      <HeavyComponent />
    </div>
  );
}
```

### Optimisation des images

```typescript
// ✅ Bon - Next.js Image
import Image from 'next/image';

<Image
  src="/large-image.jpg"
  width={800}
  height={600}
  alt="Description"
  priority // Pour les images above-the-fold
  placeholder="blur" // Placeholder flou
/>

// ❌ Mauvais - img tag
<img src="/large-image.jpg" alt="Description" />
```

---

## Accessibilité

### Texte alternatif pour images

```typescript
// ✅ Bon
<img src="/logo.png" alt="Logo de l'entreprise" />
<Image src="/product.jpg" alt="Chaussures de sport rouges" />

// ❌ Mauvais
<img src="/logo.png" alt="" />
<img src="/logo.png" />
```

### Labels pour formulaires

```typescript
// ✅ Bon
<div>
  <label htmlFor="email">Email:</label>
  <input id="email" type="email" />
</div>

// ✅ Bon - Label implicite
<label>
  Email:
  <input type="email" />
</label>

// ❌ Mauvais - Pas de label
<input type="email" placeholder="Email" />
```

### ARIA attributes

```typescript
// ✅ Bon - Bouton accessible
<button aria-label="Fermer le modal" onClick={handleClose}>
  ×
</button>

// ✅ Bon - Navigation
<nav aria-label="Navigation principale">
  <ul>
    <li><a href="/">Accueil</a></li>
    <li><a href="/about">À propos</a></li>
  </ul>
</nav>

// ✅ Bon - État de chargement
<button aria-busy={isLoading} disabled={isLoading}>
  {isLoading ? 'Chargement...' : 'Envoyer'}
</button>
```

### Navigation au clavier

```typescript
// ✅ Bon - Élément interactif accessible
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
  Cliquez-moi
</div>

// ⚠️ Mieux - Utiliser un vrai bouton
<button onClick={handleClick}>
  Cliquez-moi
</button>
```

### Structure sémantique

```typescript
// ✅ Bon - HTML sémantique
<header>
  <nav>
    <ul>
      <li><a href="/">Accueil</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Titre principal</h1>
    <section>
      <h2>Section 1</h2>
      <p>Contenu...</p>
    </section>
  </article>
</main>

<footer>
  <p>&copy; 2024</p>
</footer>

// ❌ Mauvais - Tout en div
<div className="header">
  <div className="nav">
    <div className="link">Accueil</div>
  </div>
</div>
```

---

## Sécurité

### Validation des entrées

```typescript
// ✅ Bon - Valider côté client et serveur
function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function handleSubmit(email: string) {
  if (!validateEmail(email)) {
    throw new Error('Email invalide');
  }

  // Envoyer au serveur qui DOIT aussi valider
}
```

### Éviter XSS

```typescript
// ✅ Bon - React échappe automatiquement
<div>{userInput}</div>

// ❌ DANGEREUX - Peut contenir du code malicieux
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ✅ Si vraiment nécessaire, sanitizer d'abord
import DOMPurify from 'dompurify';

<div dangerouslySetInnerHTML={{
  __html: DOMPurify.sanitize(userInput)
}} />
```

### Variables d'environnement

```typescript
// ✅ Bon - Variables serveur (next.config.js)
// Pas exposées au client
const apiKey = process.env.API_SECRET_KEY;

// ✅ Bon - Variables publiques
// Préfixe NEXT_PUBLIC_ pour exposer au client
const publicUrl = process.env.NEXT_PUBLIC_API_URL;

// ❌ DANGER - Ne jamais hardcoder
const apiKey = "sk_live_12345"; // ❌❌❌
```

### Authentification

```typescript
// ✅ Bon - Vérifier l'authentification côté serveur
// app/api/user/route.ts
export async function GET(request: Request) {
  const session = await getSession(request);

  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  // Retourner les données
}

// ❌ Mauvais - Vérification uniquement côté client
// L'utilisateur peut contourner
```

---

## Git et versioning

### Messages de commit

```bash
# ✅ Bon - Messages descriptifs
git commit -m "Ajoute la validation du formulaire de contact"
git commit -m "Corrige le bug de chargement des images"
git commit -m "Améliore les performances de la liste de produits"

# ❌ Mauvais
git commit -m "fix"
git commit -m "update"
git commit -m "changes"
```

### Branches

```bash
# ✅ Bon - Noms descriptifs
git checkout -b feature/user-authentication
git checkout -b fix/header-responsive
git checkout -b refactor/api-client

# ❌ Mauvais
git checkout -b test
git checkout -b new-branch
```

### .gitignore

```
# Dépendances
node_modules/

# Build
.next/
out/
build/
dist/

# Environnement
.env
.env.local
.env.production

# IDE
.vscode/
.idea/

# Système
.DS_Store
Thumbs.db

# Logs
*.log
```

---

## Checklist des bonnes pratiques

### Code
- [ ] Noms de variables descriptifs
- [ ] Composants petits et focalisés
- [ ] Pas de code dupliqué
- [ ] Types TypeScript pour tout
- [ ] Pas de 'any'
- [ ] Commentaires seulement si nécessaire

### Performance
- [ ] Images optimisées (Next.js Image)
- [ ] Lazy loading des composants lourds
- [ ] Mémorisation si calculs coûteux
- [ ] Pas de re-renders inutiles

### Accessibilité
- [ ] Alt text pour toutes les images
- [ ] Labels pour tous les inputs
- [ ] Navigation au clavier
- [ ] HTML sémantique
- [ ] Contraste suffisant

### Sécurité
- [ ] Validation des entrées
- [ ] Pas de secrets dans le code
- [ ] Variables d'environnement
- [ ] Authentification côté serveur
- [ ] Sanitization si dangerouslySetInnerHTML

### Organisation
- [ ] Structure de fichiers logique
- [ ] Imports groupés et ordonnés
- [ ] Un composant = un fichier
- [ ] Types dans dossier séparé

---

## Ressources

- [React Best Practices](https://react.dev/learn)
- [Next.js Best Practices](https://nextjs.org/docs)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [Web Accessibility](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Conseil** : Ne cherchez pas la perfection immédiatement. Améliorez votre code progressivement en appliquant ces pratiques petit à petit !
