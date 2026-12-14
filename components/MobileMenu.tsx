"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X, Home, ShoppingCart, Package, Users, CreditCard, BarChart3,
  Megaphone, Network, Zap, PlusCircle, Settings, HelpCircle,
  Store, ChevronDown, Copy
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
    { name: "Clients", icon: Users, href: "/customers" },
    { name: "Revenus", icon: CreditCard, href: "/revenues" },
    { name: "Analytiques", icon: BarChart3, href: "/analytics" },
    { name: "Marketing", icon: Megaphone, href: "/marketing" },
    { name: "Affiliation", icon: Network, href: "/affiliation" },
    { name: "Automatisations", icon: Zap, href: "/automations" },
    { name: "Plus", icon: PlusCircle, href: "/more" },
    { name: "Paramètres", icon: Settings, href: "/settings" },
  ];

  return (
    <>
      {/* Menu plein écran (uniquement sur mobile) */}
      <div className="fixed inset-0 z-50 bg-white flex flex-col md:hidden">
        
        {/* =========================================
            EN-TÊTE DU MENU
        ========================================= */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          {/* Logo */}
          <Link href="/" onClick={onClose} className="flex items-center gap-1.5 text-lg font-bold text-slate-900">
            {/* J'utilise une icône K pour faire comme le logo Chariow */}
            <span className="text-[#FFC107]">K</span>lodelWork
          </Link>

          {/* Sélecteur de boutique & Bouton Fermer */}
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs font-medium text-slate-700">
              <div className="w-4 h-4 bg-black rounded flex items-center justify-center">
                <Store size={10} className="text-white" />
              </div>
              FomaDev
              <ChevronDown size={14} className="text-gray-400" />
            </button>

            <button 
              onClick={onClose} 
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-slate-600 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* =========================================
            LISTE DES LIENS (Défilante)
        ========================================= */}
        <div className="flex-1 overflow-y-auto px-3 py-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link 
                key={item.name} 
                href={item.href} 
                onClick={onClose}
                className={`flex items-center gap-4 px-3 py-3 my-0.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-gray-100 text-slate-900 border border-gray-200" 
                    : "text-slate-600 hover:bg-gray-50"
                }`}
              >
                <item.icon size={18} className={isActive ? "text-slate-700" : "text-gray-400"} />
                {item.name}
              </Link>
            );
          })}

          {/* Ligne de séparation */}
          <div className="my-3 border-t border-gray-100"></div>

          {/* Centre d'aide */}
          <button 
            onClick={() => setIsHelpOpen(true)} 
            className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-gray-50 transition-colors"
          >
            <HelpCircle size={18} className="text-gray-400" />
            Centre d'aide
          </button>
        </div>

        {/* =========================================
            BOUTON BAS DE PAGE
        ========================================= */}
        <div className="p-4 border-t border-gray-100">
          <button className="w-full flex items-center justify-between bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-xl transition-colors">
            <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <Store size={18} className="text-slate-500" />
              Visiter ma boutique
            </div>
            <Copy size={16} className="text-slate-500" />
          </button>
        </div>

      </div>

      {/* Modal d'aide (s'affiche par dessus) */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </>
  );
}