"use client";

import { useState } from "react"; // Ajout de useState
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home, ShoppingCart, Package, Users, CreditCard, BarChart3,
  Megaphone, Network, Zap, PlusCircle, Settings, HelpCircle, ChevronLeft, ChevronRight
} from "lucide-react";
import HelpModal from "./HelpModal"; // Réintégration du Modal

interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

export default function Sidebar({ isCollapsed, toggleSidebar }: SidebarProps) {
  const pathname = usePathname();
  const [isHelpOpen, setIsHelpOpen] = useState(false); // Réintégration de l'état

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
      <aside 
        className={`hidden md:flex flex-col bg-white border-r border-gray-200 fixed h-full z-20 transition-all duration-300 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Logo */}
        <div className={`h-16 flex items-center border-b border-gray-100 ${isCollapsed ? "justify-center px-0" : "px-4"}`}>
           <Link href="/" className="flex items-center gap-2 font-bold text-lg text-slate-900">
             <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white text-sm shrink-0">K</div>
             {!isCollapsed && <span className="whitespace-nowrap">KlodelWork</span>}
           </Link>
        </div>
        
        {/* Bouton FomaDev */}
        <div className={`p-3 ${isCollapsed ? "flex justify-center px-0" : ""}`}>
          <button className={`flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition ${isCollapsed ? "w-10 h-10 justify-center" : "w-full"}`}>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-slate-900 rounded text-white flex items-center justify-center text-xs shrink-0">F</div>
              {!isCollapsed && <span className="text-sm font-medium text-slate-700 whitespace-nowrap">FomaDev</span>}
            </div>
            {!isCollapsed && <ChevronLeft size={16} className="rotate-[-90deg] text-gray-500" />}
          </button>
        </div>

        {/* Menu */}
        <nav className={`flex-1 space-y-1 overflow-y-auto pb-4 ${isCollapsed ? "px-2" : "px-3"}`}>
          {desktopMenu.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                title={isCollapsed ? item.name : undefined}
                className={`flex items-center rounded-lg text-sm font-medium transition-colors ${
                  isCollapsed ? "justify-center p-3" : "gap-3 px-3 py-2"
                } ${
                  isActive 
                    ? "bg-gray-100 text-slate-900" 
                    : "text-slate-600 hover:bg-gray-50 hover:text-slate-900"
                }`}
              >
                <item.icon size={18} className={`shrink-0 ${isActive ? "text-slate-900" : "text-gray-400"}`} />
                {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
              </Link>
            )
          })}

          <div className={`pt-4 mt-4 border-t border-gray-100 space-y-1`}>
            <Link 
              href="/settings" 
              title={isCollapsed ? "Paramètres" : undefined}
              className={`flex items-center rounded-lg text-sm font-medium transition-colors ${
                isCollapsed ? "justify-center p-3" : "gap-3 px-3 py-2"
              } ${
                pathname === "/settings" ? "bg-gray-100 text-slate-900" : "text-slate-600 hover:bg-gray-50"
              }`}
            >
              <Settings size={18} className={`shrink-0 ${pathname === "/settings" ? "text-slate-900" : "text-gray-400"}`} />
              {!isCollapsed && <span className="whitespace-nowrap">Paramètres</span>}
            </Link>
            
            {/* Le bouton d'aide avec son onClick */}
            <button 
              onClick={() => setIsHelpOpen(true)}
              title={isCollapsed ? "Centre d'aide" : undefined}
              className={`w-full flex items-center rounded-lg text-sm font-medium text-slate-600 hover:bg-gray-50 transition-colors ${
                isCollapsed ? "justify-center p-3" : "gap-3 px-3 py-2"
              }`}
            >
              <HelpCircle size={18} className="text-gray-400 shrink-0" />
              {!isCollapsed && <span className="whitespace-nowrap">Centre d'aide</span>}
            </button>
          </div>
        </nav>

        {/* Bouton Réduire / Déplier */}
        <div className={`p-4 border-t border-gray-100 ${isCollapsed ? "flex justify-center px-2" : ""}`}>
          <button 
            onClick={toggleSidebar}
            className={`flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors ${
              isCollapsed ? "justify-center w-10 h-10" : "gap-3"
            }`}
          >
            <div className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center shrink-0">
              {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </div>
            {!isCollapsed && <span className="whitespace-nowrap">Réduire le menu</span>}
          </button>
        </div>
      </aside>

      {/* Le Modal d'aide est réintégré ici */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </>
  );
}