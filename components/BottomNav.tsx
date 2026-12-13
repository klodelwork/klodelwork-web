"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingCart, Package, Network, LayoutGrid } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Accueil", icon: Home, href: "/" },
    { name: "Produits", icon: Package, href: "/products" },
    { name: "Ventes", icon: ShoppingCart, href: "/sales" }, // URL en anglais
    { name: "Affilié", icon: Network, href: "/affiliation" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center pt-2 pb-[env(safe-area-inset-bottom)] z-30">
      {menuItems.map((item) => {
        const isActive = pathname === item.href;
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
      <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 pb-1">
        <LayoutGrid size={20} className="mb-1" />
        <span className="text-[10px] font-medium">Menu</span>
      </button>
    </nav>
  );
}