import type { CategoryId } from "./categories";

export interface Ebook {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  authorRole?: string;
  verified?: boolean;
  category: CategoryId;
  tags?: string[];
  price: number;
  rating: number;
  reviewsCount?: number;
  readersCount?: string;
  likes?: string;
  comments?: number;
  cover: string;
  description: string;
  format?: string;
  size?: string;
  language?: string;
  excerpt?: string;
}

export const ebooks: Ebook[] = [
  {
    id: "1",
    title: "20 recettes de burgers américains",
    author: "Élise M. Tumba",
    authorRole: "Auteur • La Plume Dorée",
    verified: true,
    category: "cuisine",
    tags: ["Cuisine", "Recettes rapides"],
    price: 5000,
    rating: 4.8,
    reviewsCount: 4200,
    readersCount: "12 000+",
    likes: "4,2 K",
    comments: 268,
    cover: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=60",
    description: "Des recettes simples et délicieuses pour tous les gourmands.",
    format: "E-book (PDF)",
    size: "2.5 Mo",
    language: "Français",
    excerpt: "Découvrez les secrets d'un burger parfait, de la sauce maison au pain brioché doré."
  },
  {
    id: "2",
    title: "Développez vos compétences",
    subtitle: "Apprendre. Progresser. Réussir.",
    author: "Maxwell K.",
    authorRole: "Formateur Expert",
    verified: true,
    category: "formation",
    tags: ["Formation", "Carrière"],
    price: 10000,
    rating: 4.7,
    reviewsCount: 3800,
    readersCount: "15 000+",
    likes: "3,8 K",
    comments: 412,
    cover: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&auto=format&fit=crop&q=60",
    description: "Acquérez de nouvelles compétences pour booster votre carrière.",
    format: "E-book (PDF)",
    size: "3.1 Mo",
    language: "Français",
    excerpt: "Chapitre 1 : Identifier ses forces et construire un plan de progression clair."
  },
  {
    id: "3",
    title: "Les secrets de l'ombre",
    author: "Élise M. Tumba",
    authorRole: "Romancière",
    verified: true,
    category: "horreur",
    tags: ["Roman", "Mystère"],
    price: 6000,
    rating: 4.6,
    reviewsCount: 2900,
    readersCount: "8 500+",
    likes: "2,9 K",
    comments: 187,
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=60",
    description: "Un roman captivant plein de mystère et d'émotions.",
    format: "E-book (PDF)",
    size: "1.8 Mo",
    language: "Français",
    excerpt: "La nuit tombait sur la ville quand la première silhouette apparut sous le lampadaire."
  },
  {
    id: "4",
    title: "Devenir Entrepreneur",
    subtitle: "Passer de l'idée au succès",
    author: "David Mukendi",
    authorRole: "Entrepreneur",
    verified: true,
    category: "business",
    tags: ["Business", "Développement personnel", "Réussite"],
    price: 5000,
    rating: 4.8,
    reviewsCount: 12432,
    readersCount: "120 000+",
    likes: "5,1 K",
    comments: 320,
    cover: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&auto=format&fit=crop&q=60",
    description: "Un guide pratique et inspirant pour apprendre à entreprendre, à développer vos compétences et à bâtir une source de revenus durable. Ce livre vous donne les clés du succès, pas à pas.",
    format: "E-book (PDF)",
    size: "2.5 Mo",
    language: "Français",
    excerpt: "Tout commence par une idée, mais c'est l'exécution qui transforme une idée en entreprise."
  },
  {
    id: "5",
    title: "Recettes Simples",
    author: "Marie Tshibanda",
    authorRole: "Cheffe cuisinière",
    verified: true,
    category: "cuisine",
    tags: ["Cuisine", "Famille"],
    price: 5000,
    rating: 4.7,
    reviewsCount: 8000,
    readersCount: "20 000+",
    likes: "3,2 K",
    comments: 150,
    cover: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop&q=60",
    description: "Des plats savoureux et faciles à préparer pour toute la famille.",
    format: "E-book (PDF)",
    size: "2.2 Mo",
    language: "Français"
  },
  {
    id: "6",
    title: "Réussir dans la Vie",
    author: "Joseph Kalombo",
    authorRole: "Coach de vie",
    verified: true,
    category: "developpement",
    tags: ["Développement personnel", "Mindset"],
    price: 5000,
    rating: 4.9,
    reviewsCount: 15000,
    readersCount: "30 000+",
    likes: "4,9 K",
    comments: 210,
    cover: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=600&auto=format&fit=crop&q=60",
    description: "Les clés mentales et pratiques pour atteindre vos objectifs.",
    format: "E-book (PDF)",
    size: "1.9 Mo",
    language: "Français"
  }
];