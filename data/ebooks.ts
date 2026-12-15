import type { CategoryId } from "./categories";

export interface Ebook {
  id: string;
  title: string;
  author: string;
  category: CategoryId;
  price: number;
  rating: number;
  cover: string;
  description: string;
  sales: number;
}

export const ebooks: Ebook[] = [
  {
    id: "1", title: "Cuisine Africaine Moderne", author: "Chef Amara",
    category: "cuisine", price: 12000, rating: 4.8, sales: 214,
    cover: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=60",
    description: "Redécouvrez les saveurs d'Afrique avec 60 recettes modernes et accessibles.",
  },
  {
    id: "2", title: "Maîtriser le Design UI/UX en 30 jours", author: "Yannick K.",
    category: "formation", price: 35000, rating: 4.9, sales: 158,
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=60",
    description: "De zéro à designer produit : méthodologie, outils et études de cas.",
  },
  {
    id: "3", title: "La Maison des Murmures", author: "Sandra M.",
    category: "horreur", price: 6000, rating: 4.6, sales: 97,
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=60",
    description: "Un thriller psychologique troublant, à ne pas lire seul la nuit.",
  },
  {
    id: "4", title: "Le Royaume des Cendres", author: "Anselme D.",
    category: "fantasy", price: 8000, rating: 4.7, sales: 132,
    cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600&auto=format&fit=crop&q=60",
    description: "Une épopée fantastique où un royaume renaît de ses cendres.",
  },
  {
    id: "5", title: "Lancer son Business Digital en Afrique", author: "Kofi A.",
    category: "business", price: 28000, rating: 4.9, sales: 301,
    cover: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&auto=format&fit=crop&q=60",
    description: "Le guide pratique pour créer, financer et développer un business digital sur le continent.",
  },
  {
    id: "6", title: "Trouver sa Voie : Guide de Vie", author: "Léa T.",
    category: "coaching", price: 15000, rating: 4.7, sales: 88,
    cover: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=60",
    description: "Un accompagnement pas à pas pour clarifier vos objectifs et retrouver confiance.",
  },
  {
    id: "7", title: "L'Art de la Discipline", author: "Jonas B.",
    category: "developpement", price: 10000, rating: 4.8, sales: 245,
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&auto=format&fit=crop&q=60",
    description: "Comment construire des habitudes solides et tenir vos engagements.",
  },
  {
    id: "8", title: "Les Larmes de Kinshasa", author: "Bemba N.",
    category: "roman", price: 9000, rating: 4.5, sales: 61,
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&auto=format&fit=crop&q=60",
    description: "Un roman poignant qui traverse les nuits et les espoirs d'une ville.",
  },
  {
    id: "9", title: "Next.js & NestJS : le Guide Complet", author: "FomaDev",
    category: "formation", price: 40000, rating: 5.0, sales: 412,
    cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60",
    description: "Construisez des applications web modernes, du front au backend, avec des projets réels.",
  },
  {
    id: "10", title: "100 Recettes Congolaises Rapides", author: "Mama Nzuzi",
    category: "cuisine", price: 7500, rating: 4.6, sales: 176,
    cover: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop&q=60",
    description: "Le meilleur de la cuisine congolaise expliqué simplement, pour tous les jours.",
  },
];