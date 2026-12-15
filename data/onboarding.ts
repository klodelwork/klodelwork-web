export type UserRole = "buyer" | "creator" | "visitor";

export interface RoleOption {
  id: UserRole;
  label: string;
  description: string;
  icon: string;
}

export const roles: RoleOption[] = [
  {
    id: "buyer",
    label: "Acheteur",
    description: "Explorer la librairie et acheter des ebooks, formations et contenus numériques.",
    icon: "📚",
  },
  {
    id: "creator",
    label: "Vendeur / Créateur",
    description: "Publier, vendre et promouvoir vos propres produits numériques.",
    icon: "🚀",
  },
  {
    id: "visitor",
    label: "Simple utilisateur",
    description: "Découvrir la plateforme et parcourir le catalogue librement.",
    icon: "👀",
  },
];