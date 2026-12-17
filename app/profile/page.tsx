"use client";

import Link from "next/link";
import {
  Bell, Settings, Camera, BadgeCheck, Crown, Store, PenLine,
  BookOpen, TrendingUp, ShoppingCart, Users, Handshake, Shield,
  ChevronRight, Flame, Star, ArrowUpRight
} from "lucide-react";
import { ebooks } from "@/data/ebooks";

export default function ProfilePage() {
  // Les 6 actions rapides de la capture
  const quickActions = [
    {
      title: "Rédaction",
      subtitle: "Créez vos e-books",
      icon: PenLine,
      href: "/products/create/form",
      color: "bg-purple-100 text-[#5A2C86]",
    },
    {
      title: "Publications",
      subtitle: "Gérez vos livres",
      icon: BookOpen,
      href: "/products",
      color: "bg-purple-100 text-[#5A2C86]",
    },
    {
      title: "Mes ventes",
      subtitle: "Suivez vos ventes",
      icon: TrendingUp,
      href: "/sales",
      color: "bg-purple-100 text-[#5A2C86]",
    },
    {
      title: "Mes achats",
      subtitle: "Vos e-books achetés",
      icon: ShoppingCart,
      href: "/customers",
      color: "bg-purple-100 text-[#5A2C86]",
    },
    {
      title: "Visiteurs de ma boutique",
      subtitle: "Analysez votre audience",
      icon: Users,
      href: "/analytics",
      color: "bg-purple-100 text-[#5A2C86]",
    },
    {
      title: "Affiliation",
      subtitle: "Gagnez des commissions",
      icon: Handshake,
      href: "/affiliation",
      color: "bg-purple-100 text-[#5A2C86]",
    },
  ];

  // Tendances du marché (Top 3)
  const trending = [
    {
      rank: 1,
      title: "Recettes de Burgers Américains",
      category: "Cuisine • Recettes",
      badge: "Très demandé",
      badgeClass: "bg-red-50 text-red-600",
      icon: Flame,
      image: ebooks[0]?.cover,
    },
    {
      rank: 2,
      title: "Maîtriser l'Intelligence Artificielle",
      category: "Technologie • Astuces",
      badge: "En hausse",
      badgeClass: "bg-green-50 text-green-600",
      icon: TrendingUp,
      image: ebooks[5]?.cover,
    },
    {
      rank: 3,
      title: "Zen & Sérénité",
      category: "Bien-être • Développement personnel",
      badge: "Populaire",
      badgeClass: "bg-purple-50 text-[#5A2C86]",
      icon: Star,
      image: ebooks[3]?.cover,
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 pb-8">
      
      {/* ============ HEADER ============ */}
      <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/30">
        <Link href="/profile" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-[#5A2C86] flex items-center justify-center text-[#FFC107] shadow-sm">
            <PenLine size={18} />
          </div>
          <span className="font-serif font-bold text-xl md:text-2xl text-[#2A1147] tracking-tight">
            Klodel Work
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <button className="relative p-2 text-slate-700 hover:bg-gray-100 rounded-full transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <Link
            href="/settings"
            className="p-2 text-slate-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Settings size={20} />
          </Link>
        </div>
      </div>

      {/* ============ CARTE MON ESPACE CRÉATEUR ============ */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          {/* Avatar doré + caméra */}
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#D4AF37] via-[#FFC107] to-[#D4AF37] shadow-md">
              <div className="w-full h-full rounded-full bg-[#2A1147] flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
                {/* Tu pourras mettre une vraie photo ici */}
                <span>F</span>
              </div>
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#5A2C86] text-white rounded-full flex items-center justify-center border-2 border-white shadow">
              <Camera size={14} />
            </button>
          </div>

          {/* Infos créateur */}
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-1">
              <h1 className="text-xl font-bold text-slate-900">
                Mon espace créateur
              </h1>
              <BadgeCheck size={18} className="text-[#D4AF37] fill-[#FFC107]/20" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-[#5A2C86] text-xs font-semibold border border-purple-100 mb-2">
              <Crown size={13} /> Profil professionnel
            </div>

            <div className="text-xs font-medium text-slate-500">
              Auteur • Éditeur • Vendeur
            </div>
          </div>
        </div>

        {/* 3 Statistiques */}
        <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-gray-100 text-center">
          <div className="border-r border-gray-100">
            <div className="text-xl font-bold text-slate-900">12</div>
            <div className="text-xs text-slate-500">Publications</div>
          </div>
          <div className="border-r border-gray-100">
            <div className="text-xl font-bold text-slate-900">8,4 k</div>
            <div className="text-xs text-slate-500">Visiteurs</div>
          </div>
          <div>
            <div className="text-xl font-bold text-slate-900">326</div>
            <div className="text-xs text-slate-500">Abonnés</div>
          </div>
        </div>

        {/* Bouton Voir ma boutique */}
        <Link
          href="/library"
          className="mt-5 w-full flex items-center justify-center gap-2 bg-[#3B1366] hover:bg-[#2A1147] text-white py-3 rounded-full text-sm font-semibold transition-colors shadow-sm"
        >
          <Store size={16} /> Voir ma boutique <ChevronRight size={16} />
        </Link>
      </div>

      {/* ============ GRILLE 6 ACTIONS ============ */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              href={action.href}
              className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center text-center hover:border-[#5A2C86]/30 hover:shadow-sm transition-all"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-2.5 ${action.color}`}>
                <Icon size={22} />
              </div>
              <div className="font-bold text-slate-900 text-xs sm:text-sm leading-tight">
                {action.title}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {action.subtitle}
              </div>
            </Link>
          );
        })}
      </div>

      {/* ============ BANNIÈRE CRÉER MON BADGE ============ */}
      <div className="bg-gradient-to-r from-[#FFF8E1] to-[#FFE082]/40 border border-[#FFC107]/50 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-[#FFC107]/25 flex items-center justify-center shrink-0 text-[#D4AF37]">
          <Shield size={26} className="fill-[#FFC107] text-[#5A2C86]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-900 text-sm">
              Créer mon badge
            </span>
            <span className="bg-[#FFC107] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
              Badge certifié
            </span>
          </div>
          <div className="text-xs text-slate-600 mt-0.5">
            Gagnez en visibilité et rassurez vos lecteurs
          </div>
        </div>
        <button className="w-9 h-9 rounded-full bg-[#3B1366] text-white flex items-center justify-center shrink-0 hover:bg-[#2A1147] transition-colors">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* ============ MA BIBLIOTHÈQUE ============ */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base md:text-lg font-serif font-bold text-slate-900 flex items-center gap-2">
            <BookOpen size={20} className="text-[#5A2C86]" /> Ma bibliothèque
          </h2>
          <Link
            href="/products"
            className="text-xs font-semibold text-[#5A2C86] flex items-center gap-1 hover:underline"
          >
            Tout voir <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {ebooks.slice(0, 3).map((book) => (
            <Link
              key={book.id}
              href={`/library/${book.id}`}
              className="group relative rounded-2xl overflow-hidden border border-gray-200 bg-slate-900 aspect-[3/4] shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-2.5 left-2.5 right-2.5">
                <div className="font-serif font-bold text-white text-xs sm:text-sm leading-tight drop-shadow">
                  {book.title}
                </div>
              </div>
              <div className="absolute bottom-2.5 inset-x-0 text-center">
                <span className="text-[10px] font-semibold text-white/90 tracking-wide">
                  Klodel Work
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ============ TENDANCES DU MARCHÉ ============ */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base md:text-lg font-serif font-bold text-slate-900 flex items-center gap-2">
            <Flame size={20} className="text-orange-500 fill-orange-500" /> Tendances du marché
          </h2>
          <Link
            href="/library"
            className="text-xs font-semibold text-[#5A2C86] flex items-center gap-1 hover:underline"
          >
            Voir plus <ChevronRight size={14} />
          </Link>
        </div>

        <div className="space-y-2.5">
          {trending.map((item) => {
            const BadgeIcon = item.icon;
            return (
              <div
                key={item.rank}
                className="bg-white border border-gray-200 rounded-2xl p-3 flex items-center gap-3 hover:shadow-sm transition-shadow"
              >
                {/* Rang */}
                <div className="w-7 h-7 rounded-full bg-[#FFF8E1] text-[#5A2C86] font-bold text-xs flex items-center justify-center shrink-0">
                  {item.rank}
                </div>

                {/* Miniature */}
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Infos */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {item.category}
                  </div>
                </div>

                {/* Badge tendance */}
                <span
                  className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${item.badgeClass}`}
                >
                  <BadgeIcon size={11} /> {item.badge}
                </span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}