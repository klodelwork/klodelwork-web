"use client";

import Link from "next/link";
import {
  Bell, Settings, Camera, BadgeCheck, Eye, BookOpen, Users,
  Wallet, ChevronRight, GraduationCap, ShoppingBag, ShoppingCart,
  PenLine, Handshake
} from "lucide-react";
import { ebooks } from "@/data/ebooks";

export default function ProfilePage() {
  const actions = [
    { title: "Mes achats", icon: ShoppingBag, href: "/customers", color: "bg-purple-100 text-[#5A2C86]" },
    { title: "Mes ventes", icon: ShoppingCart, href: "/sales", color: "bg-indigo-100 text-indigo-600" },
    { title: "Rédaction", icon: PenLine, href: "/products/create/form", color: "bg-yellow-100 text-yellow-600" },
    { title: "Affiliation", icon: Handshake, href: "/affiliation", color: "bg-green-100 text-green-600" },
  ];

  return (
    <div className="w-full space-y-5 pb-6">

      {/* Header mobile */}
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

      {/* Carte Profil */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <div className="flex flex-col items-center text-center">
          {/* Avatar + caméra */}
          <div className="relative mb-3">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2A1147] to-[#5A2C86] flex items-center justify-center text-[#FFC107] text-3xl font-serif font-bold border-4 border-[#FFC107]/30">
              K
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#5A2C86] text-white rounded-full flex items-center justify-center border-2 border-white shadow">
              <Camera size={14} />
            </button>
          </div>

          {/* Nom + vérifié */}
          <div className="flex items-center gap-1.5 mb-1">
            <h1 className="text-xl font-bold text-slate-900">Klodel Work</h1>
            <BadgeCheck size={18} className="text-blue-500" />
          </div>

          {/* Handle */}
          <div className="text-sm text-slate-500 mb-2">@klodelwork</div>

          {/* Badge Formateur Certifié */}
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-100 text-[#5A2C86] text-xs font-semibold mb-3">
            <GraduationCap size={14} /> Formateur Certifié
          </span>

          {/* Bio */}
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Créez, publiez et partagez vos livres avec une audience mondiale.
          </p>
        </div>

        {/* 3 stats */}
        <div className="grid grid-cols-3 gap-2 mt-5 pt-5 border-t border-gray-100 text-center">
          <div>
            <div className="flex items-center justify-center text-[#5A2C86] mb-1">
              <Eye size={16} />
            </div>
            <div className="text-lg font-bold text-slate-900">125.6K</div>
            <div className="text-[11px] text-slate-500">Visiteurs</div>
          </div>
          <div className="border-x border-gray-100">
            <div className="flex items-center justify-center text-[#5A2C86] mb-1">
              <BookOpen size={16} />
            </div>
            <div className="text-lg font-bold text-slate-900">48</div>
            <div className="text-[11px] text-slate-500">Livres publiés</div>
          </div>
          <div>
            <div className="flex items-center justify-center text-[#5A2C86] mb-1">
              <Users size={16} />
            </div>
            <div className="text-lg font-bold text-slate-900">36.8K</div>
            <div className="text-[11px] text-slate-500">Abonnés</div>
          </div>
        </div>
      </div>

      {/* Portefeuille */}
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

      {/* Badge de Certification */}
      <div className="bg-[#f5f0ff] border border-purple-100 rounded-2xl p-4 flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#FFC107]/20 flex items-center justify-center shrink-0">
          <GraduationCap size={24} className="text-[#5A2C86]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-slate-900">Badge de Certification</div>
          <div className="text-[11px] text-[#5A2C86] font-semibold">Formateur Certifié</div>
          <div className="text-[10px] text-slate-500">Soyez visible, inspirez et partagez.</div>
        </div>
      </div>

      {/* Grille 2x2 */}
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              href={action.href}
              className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 hover:border-[#5A2C86]/30 hover:shadow-sm transition-all"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${action.color}`}>
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-slate-900 text-xs">{action.title}</div>
              </div>
              <ChevronRight size={14} className="text-gray-400 shrink-0" />
            </Link>
          );
        })}
      </div>

      {/* Mes contenus */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-serif font-bold text-slate-900 flex items-center gap-2">
            <span className="w-1 h-5 bg-[#5A2C86] rounded-full inline-block" />
            Mes contenus
          </h2>
          <Link href="/products" className="text-xs font-semibold text-[#5A2C86] flex items-center gap-1">
            Voir tout <ChevronRight size={13} />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {ebooks.slice(0, 4).map((book) => (
            <Link
              key={book.id}
              href={`/library/${book.id}`}
              className="shrink-0 w-32 rounded-xl overflow-hidden bg-white border border-gray-200 hover:shadow-sm transition-shadow"
            >
              <div className="aspect-[3/4] bg-slate-100 relative">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                <span className="absolute bottom-2 left-2 right-2 bg-[#5A2C86] text-white text-[9px] font-semibold py-1 rounded text-center">
                  📖 Mon livre
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}