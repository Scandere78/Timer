# Next.js - Guide complet

## Table des matières
1. [Qu'est-ce que Next.js ?](#quest-ce-que-nextjs)
2. [Structure du projet](#structure-du-projet)
3. [App Router](#app-router)
4. [Pages](#pages)
5. [Layouts](#layouts)
6. [Navigation](#navigation)
7. [Images](#images)
8. [Métadonnées](#métadonnées)
9. [Routes dynamiques](#routes-dynamiques)
10. [Loading et Error](#loading-et-error)

---

## Qu'est-ce que Next.js ?

Next.js est un framework React qui ajoute des fonctionnalités puissantes :

- **Routing automatique** : Créez des pages en créant des fichiers
- **Server Components** : Composants qui s'exécutent côté serveur
- **Optimisations** : Images, fonts, scripts optimisés automatiquement
- **TypeScript** : Support natif de TypeScript

---

## Structure du projet

```
mon-projet/
├── app/                      # Dossier principal (App Router)
│   ├── page.tsx             # Page d'accueil (/)
│   ├── layout.tsx           # Layout principal
│   ├── globals.css          # Styles globaux
│   ├── about/
│   │   └── page.tsx         # Page /about
│   └── blog/
│       ├── page.tsx         # Page /blog
│       └── [id]/
│           └── page.tsx     # Page /blog/123
│
├── components/              # Composants réutilisables
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Button.tsx
│
├── public/                  # Fichiers statiques
│   ├── images/
│   ├── favicon.ico
│   └── logo.svg
│
├── node_modules/            # Dépendances (généré)
├── package.json             # Configuration du projet
├── tsconfig.json            # Configuration TypeScript
├── tailwind.config.js       # Configuration Tailwind
└── next.config.js           # Configuration Next.js
```

---

## App Router

Le App Router utilise le dossier `app/` pour créer des routes.

### Fichiers spéciaux

```
app/
├── layout.tsx        # Layout partagé (obligatoire à la racine)
├── page.tsx          # Page (route)
├── loading.tsx       # État de chargement
├── error.tsx         # Gestion d'erreurs
├── not-found.tsx     # Page 404
└── template.tsx      # Template (comme layout mais re-render)
```

### Exemples de routes

```
app/page.tsx                    → /
app/about/page.tsx              → /about
app/blog/page.tsx               → /blog
app/blog/[id]/page.tsx          → /blog/123
app/shop/[category]/page.tsx    → /shop/electronics
app/dashboard/settings/page.tsx → /dashboard/settings
```

---

## Pages

### Page de base

```typescript
// app/page.tsx
export default function Home() {
  return (
    <div>
      <h1>Accueil</h1>
      <p>Bienvenue sur mon site</p>
    </div>
  );
}
```

### Page About

```typescript
// app/about/page.tsx
export default function About() {
  return (
    <div>
      <h1>À propos</h1>
      <p>Informations sur notre entreprise</p>
    </div>
  );
}
```

### Page avec métadonnées

```typescript
// app/about/page.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'À propos',
  description: 'Page à propos de notre entreprise',
};

export default function About() {
  return (
    <div>
      <h1>À propos</h1>
    </div>
  );
}
```

### Server Component vs Client Component

```typescript
// Server Component (par défaut)
// - S'exécute côté serveur
// - Pas d'interactivité (pas de useState, onClick, etc.)
// - Meilleure performance
export default function ServerComponent() {
  return <div>Je suis un Server Component</div>;
}

// Client Component
// - Ajoutez 'use client' en haut
// - Peut utiliser useState, useEffect, onClick, etc.
// - S'exécute dans le navigateur
'use client';

import { useState } from 'react';

export default function ClientComponent() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

---

## Layouts

Les layouts permettent de partager du code entre plusieurs pages.

### Layout racine (obligatoire)

```typescript
// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <header>
          <nav>Navigation</nav>
        </header>

        <main>{children}</main>

        <footer>
          <p>&copy; 2024 Mon Site</p>
        </footer>
      </body>
    </html>
  );
}
```

### Layout imbriqué

```typescript
// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-100">
        <nav>
          <a href="/dashboard">Accueil</a>
          <a href="/dashboard/settings">Paramètres</a>
          <a href="/dashboard/profile">Profil</a>
        </nav>
      </aside>

      {/* Contenu principal */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}

// app/dashboard/page.tsx
// Utilise automatiquement le layout ci-dessus
export default function Dashboard() {
  return <h1>Dashboard</h1>;
}
```

### Layout avec métadonnées

```typescript
// app/layout.tsx
import { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Mon Site',
    template: '%s | Mon Site' // %s = titre de la page
  },
  description: 'Description de mon site',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
```

---

## Navigation

### Link Component

```typescript
import Link from 'next/link';

export default function Navigation() {
  return (
    <nav>
      {/* Navigation simple */}
      <Link href="/">Accueil</Link>
      <Link href="/about">À propos</Link>
      <Link href="/contact">Contact</Link>

      {/* Avec className */}
      <Link href="/blog" className="text-blue-500 hover:underline">
        Blog
      </Link>

      {/* Route dynamique */}
      <Link href="/blog/123">
        Article 123
      </Link>

      {/* Lien externe (ouvre dans un nouvel onglet) */}
      <Link href="https://example.com" target="_blank" rel="noopener">
        Site externe
      </Link>
    </nav>
  );
}
```

### Navigation programmatique

```typescript
'use client';

import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Faire quelque chose...

    // Puis naviguer
    router.push('/dashboard');

    // Autres méthodes
    // router.back(); // Retour arrière
    // router.forward(); // Avancer
    // router.refresh(); // Rafraîchir
  };

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Se connecter</button>
    </form>
  );
}
```

### Active Link

```typescript
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Accueil' },
    { href: '/about', label: 'À propos' },
    { href: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="flex gap-4">
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          className={
            pathname === link.href
              ? 'text-blue-500 font-bold' // Actif
              : 'text-gray-500' // Inactif
          }
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
```

---

## Images

Next.js optimise automatiquement les images.

### Image de base

```typescript
import Image from 'next/image';

export default function Page() {
  return (
    <div>
      {/* Image du dossier public */}
      <Image
        src="/logo.png"
        alt="Logo"
        width={200}
        height={100}
      />

      {/* Image avec chemin complet */}
      <Image
        src="/images/hero.jpg"
        alt="Hero"
        width={1920}
        height={1080}
      />
    </div>
  );
}
```

### Image responsive

```typescript
import Image from 'next/image';

export default function Hero() {
  return (
    <div className="relative w-full h-screen">
      <Image
        src="/hero.jpg"
        alt="Hero"
        fill // Remplit le conteneur parent
        className="object-cover" // Couvre tout l'espace
        priority // Charge en priorité
      />
    </div>
  );
}
```

### Image avec Tailwind

```typescript
import Image from 'next/image';

export default function Card() {
  return (
    <div>
      {/* Image carrée */}
      <Image
        src="/product.jpg"
        alt="Produit"
        width={300}
        height={300}
        className="rounded-lg shadow-lg"
      />

      {/* Image pleine largeur */}
      <Image
        src="/banner.jpg"
        alt="Banner"
        width={1920}
        height={400}
        className="w-full h-auto"
      />

      {/* Image avec ratio 16:9 */}
      <div className="relative w-full aspect-video">
        <Image
          src="/video-thumbnail.jpg"
          alt="Thumbnail"
          fill
          className="object-cover rounded"
        />
      </div>
    </div>
  );
}
```

### Image externe

```typescript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;

// Utilisation
import Image from 'next/image';

export default function Page() {
  return (
    <Image
      src="https://images.unsplash.com/photo-123"
      alt="Photo"
      width={800}
      height={600}
    />
  );
}
```

---

## Métadonnées

### Métadonnées statiques

```typescript
// app/page.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accueil',
  description: 'Page d\'accueil de mon site',
};

export default function Home() {
  return <h1>Accueil</h1>;
}
```

### Métadonnées complètes

```typescript
// app/about/page.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'À propos',
  description: 'Page à propos de notre entreprise',
  keywords: ['entreprise', 'à propos', 'équipe'],
  authors: [{ name: 'Votre Nom' }],
  openGraph: {
    title: 'À propos',
    description: 'Page à propos',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'À propos',
    description: 'Page à propos',
    images: ['/twitter-image.jpg'],
  },
};

export default function About() {
  return <h1>À propos</h1>;
}
```

### Métadonnées dynamiques

```typescript
// app/blog/[id]/page.tsx
import { Metadata } from 'next';

interface Props {
  params: { id: string };
}

// Générer des métadonnées dynamiques
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // Récupérer les données de l'article
  const article = await fetch(`https://api.example.com/posts/${params.id}`)
    .then(res => res.json());

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default function BlogPost({ params }: Props) {
  return <h1>Article {params.id}</h1>;
}
```

---

## Routes dynamiques

### Route simple

```typescript
// app/blog/[id]/page.tsx
interface Props {
  params: {
    id: string;
  };
}

export default function BlogPost({ params }: Props) {
  return (
    <div>
      <h1>Article {params.id}</h1>
      <p>Contenu de l'article...</p>
    </div>
  );
}

// URL: /blog/123 → params.id = "123"
// URL: /blog/hello → params.id = "hello"
```

### Route avec récupération de données

```typescript
// app/blog/[id]/page.tsx
interface Article {
  id: string;
  title: string;
  content: string;
}

interface Props {
  params: { id: string };
}

async function getArticle(id: string): Promise<Article> {
  const res = await fetch(`https://api.example.com/posts/${id}`);
  return res.json();
}

export default async function BlogPost({ params }: Props) {
  const article = await getArticle(params.id);

  return (
    <article>
      <h1>{article.title}</h1>
      <div>{article.content}</div>
    </article>
  );
}
```

### Plusieurs paramètres dynamiques

```typescript
// app/shop/[category]/[product]/page.tsx
interface Props {
  params: {
    category: string;
    product: string;
  };
}

export default function Product({ params }: Props) {
  return (
    <div>
      <h1>Catégorie: {params.category}</h1>
      <h2>Produit: {params.product}</h2>
    </div>
  );
}

// URL: /shop/electronics/laptop
// → params.category = "electronics"
// → params.product = "laptop"
```

### Catch-all routes

```typescript
// app/docs/[...slug]/page.tsx
interface Props {
  params: {
    slug: string[];
  };
}

export default function Docs({ params }: Props) {
  return (
    <div>
      <h1>Documentation</h1>
      <p>Path: {params.slug.join('/')}</p>
    </div>
  );
}

// URL: /docs/guide/intro
// → params.slug = ["guide", "intro"]

// URL: /docs/api/v2/users
// → params.slug = ["api", "v2", "users"]
```

### Query parameters (searchParams)

```typescript
// app/search/page.tsx
interface Props {
  searchParams: {
    q?: string;
    page?: string;
  };
}

export default function Search({ searchParams }: Props) {
  const query = searchParams.q || '';
  const page = searchParams.page || '1';

  return (
    <div>
      <h1>Recherche: {query}</h1>
      <p>Page: {page}</p>
    </div>
  );
}

// URL: /search?q=nextjs&page=2
// → searchParams.q = "nextjs"
// → searchParams.page = "2"
```

---

## Loading et Error

### Loading state

```typescript
// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
    </div>
  );
}

// Automatiquement affiché pendant le chargement de page.tsx
```

### Error handling

```typescript
// app/dashboard/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">Une erreur est survenue</h1>
      <p className="text-gray-600 mb-4">{error.message}</p>
      <button
        onClick={reset}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Réessayer
      </button>
    </div>
  );
}
```

### Not Found

```typescript
// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">Page non trouvée</p>
      <Link
        href="/"
        className="bg-blue-500 text-white px-6 py-3 rounded-lg"
      >
        Retour à l'accueil
      </Link>
    </div>
  );
}
```

---

## Exemple complet

Voici un exemple de structure complète :

```
app/
├── layout.tsx           # Layout global
├── page.tsx             # Page d'accueil (/)
├── about/
│   └── page.tsx         # Page /about
├── blog/
│   ├── page.tsx         # Liste des articles (/blog)
│   └── [id]/
│       ├── page.tsx     # Article (/blog/123)
│       └── loading.tsx  # Loading pour l'article
└── dashboard/
    ├── layout.tsx       # Layout du dashboard
    ├── page.tsx         # Dashboard (/dashboard)
    ├── loading.tsx      # Loading
    ├── error.tsx        # Error
    └── settings/
        └── page.tsx     # Paramètres (/dashboard/settings)
```

---

## Commandes utiles

```bash
# Démarrer le serveur de développement
npm run dev

# Construire pour la production
npm run build

# Démarrer en production
npm run start

# Vérifier le code
npm run lint
```

---

## Résumé rapide

```typescript
// Page
// app/page.tsx
export default function Page() {
  return <div>Contenu</div>;
}

// Layout
// app/layout.tsx
export default function Layout({ children }) {
  return <html><body>{children}</body></html>;
}

// Métadonnées
export const metadata = {
  title: 'Mon titre',
  description: 'Ma description',
};

// Route dynamique
// app/blog/[id]/page.tsx
export default function Page({ params }) {
  return <div>Article {params.id}</div>;
}

// Navigation
import Link from 'next/link';
<Link href="/about">À propos</Link>

// Image
import Image from 'next/image';
<Image src="/logo.png" width={200} height={100} alt="Logo" />
```

---

**Prochaine étape** : Consultez [Tailwind CSS](./04-TAILWIND.md) pour styliser votre application !
