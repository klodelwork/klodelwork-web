"use client";

import { useState } from "react"; // Ajout de useState
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home, ShoppingCart, Package, Users, CreditCard, BarChart3,
  Megaphone, Network, Zap, PlusCircle, Settings, HelpCircle, ChevronLeft
} from "lucide-react";
import HelpModal from "./HelpModal"; // Import du popup

export default function Sidebar() {
  const pathname = usePathname();
  const [isHelpOpen, setIsHelpOpen] = useState(false); // État pour gérer l'ouverture

  const desktopMenu = [
    { name: "Accueil", icon: Home, href: "/" },
    { name: "Ventes", icon: ShoppingCart, href: "/sales" },
    { name: "Produits", icon: Package, href: "/products" },
    { name: "Clients", icon: Users, href: "/customers" },
    { name: "Revenus", icon: CreditCard, href: "/revenues" },
    { name: "Analytiques", icon: BarChart3, href: "/analytics" },
    { name: "Marketing", icon: Megaphone, href: "/marketing" },
    { name: "Affiliation", icon: Network, href: "/affiliation" },
    { name: "Automatisations", icon: Zap, href: "/automations" },
    { name: "Plus", icon: PlusCircle, href: "/more" },
  ];

  return (
    <>
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 fixed h-full z-20">
        <div className="h-16 flex items-center px-4 border-b border-gray-100">
           <Link href="/" className="flex items-center gap-2 font-bold text-lg text-slate-900">
             <div className="w-6 h-6 bg-black rounded flex items-center justify-center text-white text-xs">K</div>
             KlodelWork
           </Link>
        </div>
        
        <div className="p-3">
          <button className="w-full flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-slate-900 rounded text-white flex items-center justify-center text-xs">F</div>
              <span className="text-sm font-medium text-slate-700">FomaDev</span>
            </div>
            <ChevronLeft size={16} className="rotate-[-90deg] text-gray-500" />
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pb-4">
          {desktopMenu.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-gray-100 text-slate-900" 
                    : "text-slate-600 hover:bg-gray-50 hover:text-slate-900"
                }`}
              >
                <item.icon size={18} className={isActive ? "text-slate-900" : "text-gray-400"} />
                {item.name}
              </Link>
            )
          })}

          <div className="pt-4 mt-4 border-t border-gray-100 space-y-1">
            <Link href="/settings" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === "/settings" ? "bg-gray-100 text-slate-900" : "text-slate-600 hover:bg-gray-50"}`}>
              <Settings size={18} className={pathname === "/settings" ? "text-slate-900" : "text-gray-400"} />
              Paramètres
            </Link>
            
            {/* Modification ici : Ce n'est plus un Link, mais un bouton avec onClick */}
            <button 
              onClick={() => setIsHelpOpen(true)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-gray-50 transition-colors"
            >
              <HelpCircle size={18} className="text-gray-400" />
              Centre d'aide
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button className="flex items-center gap-3 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            <div className="w-6 h-6 border border-gray-300 rounded flex items-center justify-center">
              <ChevronLeft size={14} />
            </div>
            Réduire le menu
          </button>
        </div>
      </aside>

      {/* On affiche la modale ici, en dehors de l'aside pour qu'elle passe au-dessus de tout */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </>
  );
}