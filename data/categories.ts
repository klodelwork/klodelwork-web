export type CategoryId =
  | "cuisine" | "formation" | "coaching" | "horreur"
  | "fantasy" | "business" | "developpement" | "roman";

export interface Category {
  id: CategoryId;
  label: string;
  color: string;
  icon: string;
}

export const categories: Category[] = [
  { id: "cuisine",       label: "Cuisine & Recettes",        color: "bg-orange-100 text-orange-600",  icon: "🍳" },
  { id: "formation",     label: "Formations",                color: "bg-blue-100 text-blue-600",      icon: "🎓" },
  { id: "coaching",      label: "Coaching",                  color: "bg-teal-100 text-teal-600",      icon: "🧭" },
  { id: "horreur",       label: "Horreur & Thriller",        color: "bg-red-100 text-red-600",        icon: "👻" },
  { id: "fantasy",       label: "Fantasy",                   color: "bg-purple-100 text-purple-600",  icon: "🧙" },
  { id: "business",      label: "Business & Finance",        color: "bg-green-100 text-green-600",    icon: "💼" },
  { id: "developpement", label: "Développement personnel",   color: "bg-yellow-100 text-yellow-600",  icon: "🌱" },
  { id: "roman",         label: "Romans",                    color: "bg-pink-100 text-pink-600",      icon: "📖" },
];

export const getCategoryById = (id: string) => categories.find((c) => c.id === id);