"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingCart, Package, Network, LayoutGrid } from "lucide-react";
import MobileMenu from "./MobileMenu"; // Import du nouveau composant

export default function BottomNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // État pour ouvrir/fermer

  const menuItems = [
    { name: "Accueil", icon: Home, href: "/" },
    { name: "Produits", icon: Package, href: "/products" },
    { name: "Ventes", icon: ShoppingCart, href: "/sales" },
    { name: "Affilié", icon: Network, href: "/affiliation" },
  ];

  return (
    <>
      {/* Barre de navigation en bas */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center pt-2 pb-[env(safe-area-inset-bottom)] z-40">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link 
              key={item.name} 
              href={item.href} 
              className={`flex flex-col items-center justify-center w-full h-full pb-1 ${isActive ? "text-[#d4a017]" : "text-gray-500"}`}
            >
              <item.icon size={20} className="mb-1" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
        
        {/* Le bouton Menu avec l'action onClick */}
        <button 
          onClick={() => setIsMenuOpen(true)}
          className={`flex flex-col items-center justify-center w-full h-full pb-1 ${isMenuOpen ? "text-[#d4a017]" : "text-gray-500"}`}
        >
          <LayoutGrid size={20} className="mb-1" />
          <span className="text-[10px] font-medium">Menu</span>
        </button>
      </nav>

      {/* On affiche le menu mobile (il est caché par défaut) */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}