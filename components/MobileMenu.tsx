"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X, User, CreditCard, BarChart3, Megaphone, Zap, 
  PlusCircle, Settings, HelpCircle, Home, ShoppingCart, Package, Network
} from "lucide-react";
import HelpModal from "./HelpModal";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  if (!isOpen) return null;

  const menuItems = [
    { name: "Accueil", icon: Home, href: "/" },
    { name: "Ventes", icon: ShoppingCart, href: "/sales" },
    { name: "Produits", icon: Package, href: "/products" },
    { name: "Clients", icon: User, href: "/customers" },
    { name: "Revenus", icon: CreditCard, href: "/revenues" },
    { name: "Analytiques", icon: BarChart3, href: "/analytics" },
    { name: "Marketing", icon: Megaphone, href: "/marketing" },
    { name: "Affiliation", icon: Network, href: "/affiliation" },
    { name: "Automatisations", icon: Zap, href: "/automations" },
    { name: "Plus", icon: PlusCircle, href: "/more" },
    { name: "Paramètres", icon: Settings, href: "/settings" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex md:hidden">
      {/* Fond sombre */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Tiroir latéral (Slide in from left) */}
      <div className="relative w-[80%] max-w-sm h-full bg-white flex flex-col shadow-2xl animate-in slide-in-from-left duration-200">
        
        {/* En-tête du menu */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
           <div className="flex items-center gap-2 font-bold text-lg text-slate-900">
             <div className="w-6 h-6 bg-black rounded flex items-center justify-center text-white text-xs">K</div>
             KlodelWork
           </div>
           <button onClick={onClose} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
             <X size={20} />
           </button>
        </div>
        
        {/* Liste des liens */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href} 
                onClick={onClose} // Ferme le menu quand on clique sur un lien
                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "bg-gray-100 text-slate-900" : "text-slate-600 hover:bg-gray-50"
                }`}
              >
                <item.icon size={18} className={isActive ? "text-slate-900" : "text-gray-400"} />
                {item.name}
              </Link>
            );
          })}
          
          {/* Bouton Centre d'aide intégré au menu */}
          <div className="pt-4 mt-4 border-t border-gray-100">
             <button 
               onClick={() => setIsHelpOpen(true)} 
               className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-gray-50"
             >
               <HelpCircle size={18} className="text-gray-400" />
               Centre d'aide
             </button>
          </div>
        </div>
      </div>
      
      {/* On affiche le popup d'aide par dessus le menu mobile */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}