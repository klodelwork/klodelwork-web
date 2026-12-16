"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingCart, Network, LayoutGrid, BookOpen, PenLine, User } from "lucide-react";
import MobileMenu from "./MobileMenu";

export default function BottomNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Accueil", icon: Home, href: "/library" },
    { name: "Librairies", icon: BookOpen, href: "/products" },
    { name: "Parrainage", icon: Network, href: "/affiliation" },
    { name: "Rédaction", icon: PenLine, href: "/products/create" },
    { name: "Profil", icon: User, href: "/studio" },
  ];

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <>
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center pt-2 pb-[env(safe-area-inset-bottom)] z-40">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center w-full h-full pb-1 ${
              isActive(item.href) ? "text-[#5A2C86]" : "text-gray-500"
            }`}
          >
            <item.icon size={20} className="mb-1" />
            <span className="text-[10px] font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}