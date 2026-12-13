"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Home, ShoppingCart, Package, Users, CreditCard, BarChart3,
  Megaphone, Network, Zap, PlusCircle, Settings, HelpCircle,
  ChevronLeft, Search, Sun, Plus, LayoutGrid, User, X,
  Video, Lightbulb, MessageCircle
} from "lucide-react";

export default function Dashboard() {
  const [showBanner, setShowBanner] = useState(true);

  // Menu pour la Sidebar (Format PC)
  const desktopMenu = [
    { name: "Accueil", icon: Home, active: true },
    { name: "Ventes", icon: ShoppingCart },
    { name: "Produits", icon: Package },
    { name: "Clients", icon: Users },
    { name: "Revenus", icon: CreditCard },
    { name: "Analytiques", icon: BarChart3 },
    { name: "Marketing", icon: Megaphone },
    { name: "Affiliation", icon: Network },
    { name: "Automatisations", icon: Zap },
    { name: "Plus", icon: PlusCircle },
  ];

  return (
    <div className="min-h-screen bg-[#f9fafb] flex font-sans overflow-x-hidden">
      
      {/* =========================================
          SIDEBAR (Visible uniquement sur PC)
      ========================================= */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 fixed h-full z-20">
        {/* Logo & Espace */}
        <div className="h-16 flex items-center px-4 border-b border-gray-100">
           <div className="flex items-center gap-2 font-bold text-lg text-slate-900">
             <div className="w-6 h-6 bg-black rounded flex items-center justify-center text-white text-xs">K</div>
             KlodelWork
           </div>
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

        {/* Menu Principal */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pb-4">
          {desktopMenu.map((item) => (
            <Link
              key={item.name}
              href="#"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                item.active 
                  ? "bg-gray-100 text-slate-900" 
                  : "text-slate-600 hover:bg-gray-50 hover:text-slate-900"
              }`}
            >
              <item.icon size={18} className={item.active ? "text-slate-900" : "text-gray-400"} />
              {item.name}
            </Link>
          ))}

          <div className="pt-4 mt-4 border-t border-gray-100 space-y-1">
            <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-gray-50">
              <Settings size={18} className="text-gray-400" />
              Paramètres
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-gray-50">
              <HelpCircle size={18} className="text-gray-400" />
              Centre d'aide
            </Link>
          </div>
        </nav>

        {/* Bouton Réduire le menu */}
        <div className="p-4 border-t border-gray-100">
          <button className="flex items-center gap-3 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            <div className="w-6 h-6 border border-gray-300 rounded flex items-center justify-center">
              <ChevronLeft size={14} />
            </div>
            Réduire le menu
          </button>
        </div>
      </aside>

      {/* =========================================
          CONTENU PRINCIPAL
      ========================================= */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen pb-20 md:pb-0">
        
        {/* Barre du haut (Header) */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-96">
              <Search size={16} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Trouvez n'importe quoi ! Appuyez sur ⌘ + K" 
                className="bg-transparent border-none outline-none text-sm ml-2 w-full text-slate-700 placeholder-gray-400" 
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3 md:gap-4 text-gray-500">
            <button className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">
              Visiter ma boutique
            </button>
            <button className="hover:text-slate-900"><Sun size={18} /></button>
            <button className="hidden md:block hover:text-slate-900"><Plus size={18} /></button>
            <button className="hidden md:block hover:text-slate-900"><LayoutGrid size={18} /></button>
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center">
              <User size={16} />
            </div>
          </div>
        </header>

        {/* Zone de contenu défilante */}
        <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full pb-10">
          
          {/* Bannière Jaune (Installation) */}
          {showBanner && (
            <div className="bg-[#FFC107] rounded-xl p-5 md:p-6 mb-8 relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
              <div className="pr-10 md:pr-6">
                <h2 className="text-lg md:text-xl font-bold text-black mb-1">Installez l'application KlodelWork</h2>
                <p className="text-black/80 text-sm max-w-xl">
                  Suivez vos ventes et gérez votre boutique où que vous soyez. Disponible sur Android et sur iOS, en quelques secondes.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors whitespace-nowrap">
                  Je l'installe <ChevronLeft size={14} className="inline rotate-180 ml-1" />
                </button>
              </div>
              <button 
                onClick={() => setShowBanner(false)}
                className="absolute top-4 right-4 text-black/50 hover:text-black p-1"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Salutation */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2 flex items-center gap-2">
              Bon après-midi Foma ! <span className="text-3xl">👋</span>
            </h1>
            <p className="text-slate-500 text-sm md:text-base">La journée est bien partie. Que diriez-vous d'une nouvelle promotion ?</p>
          </div>

          {/* Boutons d'action rapide (Défilent sur mobile) */}
          <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">
            <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:border-slate-300 whitespace-nowrap shadow-sm">
              <Zap size={16} className="text-purple-500" /> Demander à Intellia
            </button>
            <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:border-slate-300 whitespace-nowrap shadow-sm">
              <PlusCircle size={16} className="text-slate-500" /> Ajouter un produit
            </button>
            <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:border-slate-300 whitespace-nowrap shadow-sm">
              <Network size={16} className="text-slate-500" /> Créer un workflow
            </button>
            <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:border-slate-300 whitespace-nowrap shadow-sm">
              <Package size={16} className="text-slate-500" /> Créer une réduction
            </button>
          </div>

          {/* 3 Cartes de Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <div className="flex items-center gap-2 text-slate-500 mb-4 text-sm font-medium">
                <CreditCard size={16} /> Total des ventes
              </div>
              <div className="text-3xl font-bold text-slate-900">0 CDF</div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <div className="flex items-center gap-2 text-slate-500 mb-4 text-sm font-medium">
                <ShoppingCart size={16} /> 7 derniers jours
              </div>
              <div className="text-3xl font-bold text-slate-900">0 CDF</div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <div className="flex items-center gap-2 text-slate-500 mb-4 text-sm font-medium">
                <Users size={16} /> Nombre total de clients
              </div>
              <div className="text-3xl font-bold text-slate-900">0</div>
            </div>
          </div>

          {/* Section Produits les plus vendus */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900">Produits les plus vendus</h3>
                <p className="text-sm text-slate-500">Vos produits les plus vendus basés sur le total des ventes.</p>
              </div>
              <button className="text-sm font-medium border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 bg-white">Voir tout</button>
            </div>
            
            <div className="bg-gray-100 rounded-xl p-12 flex items-center justify-center border border-gray-200">
              <p className="text-gray-500 font-medium">Aucune donnée disponible</p>
            </div>
          </div>

          {/* =========================================
              SECTION : COMMUNAUTÉ
          ========================================= */}
          <div className="mb-10">
            <div className="mb-4">
              <h3 className="font-bold text-slate-900">Communauté</h3>
              <p className="text-sm text-slate-500">Connectez-vous avec des créateurs, apprenez de nouvelles compétences et aidez à façonner l'avenir de KlodelWork.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {/* Carte 1 : Video (Youtube) */}
              <div className="bg-[#f9fafb] border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mb-4">
                  <Video size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-2">Rejoignez-nous sur Youtube</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Découvrez des vidéos pratiques pour apprendre à utiliser KlodelWork</p>
              </div>

              {/* Carte 2 : Hub */}
              <div className="bg-[#f9fafb] border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-10 h-10 bg-slate-200 text-slate-700 rounded-full flex items-center justify-center mb-4">
                  <Users size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-2">Rejoignez notre Hub</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Rejoignez la communauté d'entraide des créateurs KlodelWork</p>
              </div>

              {/* Carte 3 : Suggestions */}
              <div className="bg-[#f9fafb] border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-4">
                  <Lightbulb size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-2">Partagez vos suggestions</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Vos suggestions nous aident à améliorer KlodelWork</p>
              </div>

              {/* Carte 4 : WhatsApp */}
              <div className="bg-[#f9fafb] border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <MessageCircle size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-2">Rejoignez-nous sur WhatsApp</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Rejoignez notre canal WhatsApp</p>
              </div>
            </div>
          </div>

        </main>
      </div>

      {/* =========================================
          BOTTOM NAV (Visible uniquement sur Mobile)
      ========================================= */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center pt-2 pb-[env(safe-area-inset-bottom)] z-30">
        <Link href="#" className="flex flex-col items-center justify-center w-full h-full text-[#d4a017] pb-1">
          <Home size={20} className="mb-1" />
          <span className="text-[10px] font-medium">Accueil</span>
        </Link>
        <Link href="#" className="flex flex-col items-center justify-center w-full h-full text-gray-500 pb-1">
          <Package size={20} className="mb-1" />
          <span className="text-[10px] font-medium">Produits</span>
        </Link>
        <Link href="#" className="flex flex-col items-center justify-center w-full h-full text-gray-500 pb-1">
          <ShoppingCart size={20} className="mb-1" />
          <span className="text-[10px] font-medium">Ventes</span>
        </Link>
        <Link href="#" className="flex flex-col items-center justify-center w-full h-full text-gray-500 pb-1">
          <Network size={20} className="mb-1" />
          <span className="text-[10px] font-medium">Affilié</span>
        </Link>
        <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 pb-1">
          <LayoutGrid size={20} className="mb-1" />
          <span className="text-[10px] font-medium">Menu</span>
        </button>
      </nav>

    </div>
  );
}