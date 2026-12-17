"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell, Settings, Camera, BadgeCheck, Crown, Store, PenLine, BookOpen,
  ShoppingCart, Users, Handshake, Eye, Wallet, ChevronRight, Flame,
  TrendingUp, Star, ArrowRight, Package, Network, PlusCircle, X, ChevronLeft
} from "lucide-react";
import { ebooks } from "@/data/ebooks";

export default function StudioPage() {
  const [showBanner, setShowBanner] = useState(true);

  // Actions rapides (grille 6 cartes)
  const quickActions = [
    { title: "Rédaction", subtitle: "Créez vos e-books", icon: PenLine, href: "/products/create/form", color: "bg-purple-100 text-[#5A2C86]" },
    { title: "Publications", subtitle: "Gérez vos livres", icon: BookOpen, href: "/products", color: "bg-indigo-100 text-indigo-600" },
    { title: "Mes ventes", subtitle: "Suivez vos ventes", icon: ShoppingCart, href: "/sales", color: "bg-yellow-100 text-yellow-600" },
    { title: "Mes achats", subtitle: "Vos e-books achetés", icon: Package, href: "/customers", color: "bg-pink-100 text-pink-600" },
    { title: "Visiteurs", subtitle: "Analysez votre audience", icon: Eye, href: "/analytics", color: "bg-blue-100 text-blue-600" },
    { title: "Affiliation", subtitle: "Gagnez des commissions", icon: Handshake, href: "/affiliation", color: "bg-green-100 text-green-600" },
  ];

  // Top 3 tendances (fictif pour la Phase 1)
  const trending = [
    { rank: 1, title: "Recettes de Burgers Américains", category: "Cuisine • Recettes", badge: "Très demandé", badgeColor: "bg-red-100 text-red-600", icon: Flame },
    { rank: 2, title: "Maîtriser l'Intelligence Artificielle", category: "Technologie • Astuces", badge: "En hausse", badgeColor: "bg-green-100 text-green-600", icon: TrendingUp },
    { rank: 3, title: "Zen & Sérénité", category: "Bien-être • Développement personnel", badge: "Populaire", badgeColor: "bg-purple-100 text-[#5A2C86]", icon: Star },
  ];

  return (
    <div className="w-full space-y-6 pb-6">

      {/* Header mobile (logo + cloche + settings) */}
      <div className="flex items-center justify-between">
        <Link href="/studio" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[#5A2C86] flex items-center justify-center text-white font-bold text-sm">K</div>
          <div className="leading-tight">
            <div className="font-serif font-bold text-slate-900 text-lg">Klodel Work</div>
            <div className="text-[10px] text-slate-400">Lire • Apprendre • Réussir</div>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <button className="relative p-2 bg-white border border-gray-200 rounded-full text-slate-600">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </button>
          <Link href="/settings" className="p-2 bg-white border border-gray-200 rounded-full text-slate-600">
            <Settings size={18} />
          </Link>
        </div>
      </div>

      {/* Bannière PWA (optionnelle, garde la touche KlodelWork) */}
      {showBanner && (
        <div className="bg-[#FFC107] rounded-xl p-4 relative flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-sm">
          <div className="pr-8">
            <h2 className="text-sm md:text-base font-bold text-black mb-0.5">Installez l'application KlodelWork</h2>
            <p className="text-black/80 text-xs">Suivez vos ventes et gérez votre boutique où que vous soyez.</p>
          </div>
          <button className="bg-black text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-gray-800 whitespace-nowrap">
            Je l'installe <ChevronLeft size={12} className="inline rotate-180 ml-1" />
          </button>
          <button onClick={() => setShowBanner(false)} className="absolute top-3 right-3 text-black/50 hover:text-black p-1">
            <X size={16} />
          </button>
        </div>
      )}

      {/* ============ CARTE PROFIL CRÉATEUR ============ */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <div className="flex items-start gap-4">
          {/* Avatar avec bouton caméra */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#5A2C86] to-[#4a2170] flex items-center justify-center text-white text-2xl font-bold border-4 border-[#FFC107]/30">
              F
            </div>
            <button className="absolute bottom-0 right-0 w-7 h-7 bg-[#5A2C86] text-white rounded-full flex items-center justify-center border-2 border-white shadow">
              <Camera size={12} />
            </button>
          </div>

          {/* Infos */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <h1 className="font-bold text-slate-900 text-base md:text-lg truncate">Mon espace créateur</h1>
              <BadgeCheck size={16} className="text-[#FFC107] shrink-0" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-100 text-[#5A2C86] text-[10px] font-semibold mb-1">
              <Crown size={11} /> Profil professionnel
            </span>
            <div className="text-xs text-slate-500">Auteur • Éditeur • Vendeur</div>
          </div>
        </div>

        {/* 3 stats */}
        <div className="grid grid-cols-3 gap-2 mt-5 pt-5 border-t border-gray-100 text-center">
          <div>
            <div className="text-lg font-bold text-slate-900">12</div>
            <div className="text-[11px] text-slate-500">Publications</div>
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900">8,4 k</div>
            <div className="text-[11px] text-slate-500">Visiteurs</div>
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900">326</div>
            <div className="text-[11px] text-slate-500">Abonnés</div>
          </div>
        </div>

        {/* Bouton Voir ma boutique */}
        <Link
          href="/library"
          className="mt-4 w-full flex items-center justify-center gap-2 bg-[#5A2C86] hover:bg-[#4a2170] text-white py-3 rounded-xl text-sm font-semibold transition-colors"
        >
          <Store size={16} /> Voir ma boutique <ChevronRight size={16} />
        </Link>
      </div>

      {/* ============ ACTIONS RAPIDES (grille 6) ============ */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              href={action.href}
              className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center text-center hover:border-[#5A2C86]/30 hover:shadow-sm transition-all"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2 ${action.color}`}>
                <Icon size={20} />
              </div>
              <div className="font-bold text-slate-900 text-xs">{action.title}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{action.subtitle}</div>
            </Link>
          );
        })}
      </div>

      {/* ============ PORTEFEUILLE ============ */}
      <div className="bg-gradient-to-r from-[#2A1147] to-[#5A2C86] rounded-2xl p-5 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
            <Wallet size={22} className="text-[#FFC107]" />
          </div>
          <div>
            <div className="text-[11px] text-white/70">Mon portefeuille</div>
            <div className="text-xl font-bold">245 000 FC</div>
          </div>
        </div>
        <Link href="/revenues" className="flex items-center gap-1 text-xs font-semibold text-white/90 hover:text-white">
          Voir détails <ChevronRight size={14} />
        </Link>
      </div>

      {/* ============ BADGE CERTIFICATION ============ */}
      <div className="bg-[#FFFBEB] border border-[#FFC107]/40 rounded-2xl p-4 flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#FFC107]/20 flex items-center justify-center shrink-0">
          <BadgeCheck size={24} className="text-[#FFC107]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-slate-900">Créer mon badge certifié</div>
          <div className="text-[11px] text-slate-500">Gagnez en visibilité et rassurez vos lecteurs</div>
        </div>
        <button className="shrink-0 w-9 h-9 rounded-full bg-[#5A2C86] text-white flex items-center justify-center">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* ============ MA BIBLIOTHÈQUE (scroll horizontal) ============ */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-serif font-bold text-slate-900 flex items-center gap-2">
            <BookOpen size={18} className="text-[#5A2C86]" /> Ma bibliothèque
          </h2>
          <Link href="/products" className="text-xs font-semibold text-[#5A2C86] flex items-center gap-1">
            Tout voir <ChevronRight size={13} />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {ebooks.slice(0, 4).map((book) => (
            <Link
              key={book.id}
              href={`/library/${book.id}`}
              className="shrink-0 w-32 rounded-xl overflow-hidden bg-white border border-gray-200 hover:shadow-sm transition-shadow"
            >
              <div className="aspect-[3/4] bg-slate-100">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-2">
                <div className="text-[10px] font-semibold text-slate-900 line-clamp-2 leading-tight">{book.title}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ============ TENDANCES DU MARCHÉ ============ */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-serif font-bold text-slate-900 flex items-center gap-2">
            <Flame size={18} className="text-orange-500" /> Tendances du marché
          </h2>
          <Link href="/library" className="text-xs font-semibold text-[#5A2C86] flex items-center gap-1">
            Voir plus <ChevronRight size={13} />
          </Link>
        </div>
        <div className="space-y-2">
          {trending.map((item) => {
            const BadgeIcon = item.icon;
            return (
              <div key={item.rank} className="bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#FFFBEB] text-[#5A2C86] font-bold text-xs flex items-center justify-center shrink-0">
                  {item.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">{item.title}</div>
                  <div className="text-[11px] text-slate-500">{item.category}</div>
                </div>
                <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.badgeColor}`}>
                  <BadgeIcon size={11} /> {item.badge}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ============ ACTIONS RAPIDES SUPPLÉMENTAIRES (desktop friendly) ============ */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <Link href="/products/create" className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:border-slate-300 whitespace-nowrap shadow-sm">
          <PlusCircle size={16} className="text-slate-500" /> Ajouter un produit
        </Link>
        <Link href="/marketing/campaigns" className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:border-slate-300 whitespace-nowrap shadow-sm">
          <Network size={16} className="text-slate-500" /> Créer un workflow
        </Link>
        <Link href="/marketing/discounts" className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:border-slate-300 whitespace-nowrap shadow-sm">
          <Package size={16} className="text-slate-500" /> Créer une réduction
        </Link>
      </div>

    </div>
  );
}