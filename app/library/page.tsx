"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search, Bell, BookOpen, ChevronRight, Heart, MessageCircle, Share2, ArrowRight
} from "lucide-react";
import { ebooks } from "@/data/ebooks";
import { categories, type CategoryId } from "@/data/categories";

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");

  const filtered = useMemo(() => {
    return ebooks.filter((e) => {
      const matchesSearch =
        search.trim() === "" ||
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.author.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === "all" || e.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [search, activeCategory]);

  const featured = ebooks.slice(0, 3);

  return (
    <div className="w-full space-y-8 pb-6">
      
      {/* Header inspiré */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full border border-[#5A2C86]/20 flex items-center justify-center bg-white shadow-sm">
            <span className="text-xl">🖋️</span>
          </div>
          <div className="leading-tight">
            <div className="font-serif font-bold text-slate-900 text-lg">Klodel<span className="text-[#5A2C86]">Work</span></div>
            <div className="text-[10px] text-slate-400">Librairie numérique</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-white border border-gray-200 rounded-full px-3 py-2 w-64">
            <Search size={15} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="bg-transparent outline-none text-xs ml-2 w-full text-slate-700"
            />
          </div>
          <button className="relative p-2 bg-white border border-gray-200 rounded-full text-slate-600">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </button>
        </div>
      </div>

      {/* Recherche mobile */}
      <div className="sm:hidden flex items-center bg-white border border-gray-200 rounded-full px-4 py-2.5">
        <Search size={16} className="text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher..."
          className="bg-transparent outline-none text-sm ml-2 w-full text-slate-700"
        />
      </div>

      {/* Bannière Hero */}
      <div className="bg-gradient-to-r from-[#2A1147] via-[#4B1F7A] to-[#5A2C86] rounded-3xl p-6 md:p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-md">
          <h1 className="text-2xl md:text-3xl font-serif font-bold leading-tight mb-2">
            Enrichissez-vous <span className="text-[#FFC107]">financièrement</span> et mentalement.
          </h1>
          <p className="text-sm text-white/80 mb-5">
            Créez vos e-books, vendez-les sur KlodelWork et développez vos revenus.
          </p>
          <Link
            href="/products/create"
            className="inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#e0a800] text-black px-5 py-2.5 rounded-full text-sm font-bold transition-colors"
          >
            Commencer maintenant <ArrowRight size={16} />
          </Link>
        </div>
        <div className="absolute -right-10 -bottom-10 w-56 h-56 bg-white/10 rounded-full blur-2xl" />
      </div>

      {/* Catégories */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-serif font-bold text-slate-900 flex items-center gap-2">
            <span className="w-1 h-5 bg-[#5A2C86] rounded-full inline-block" />
            Nos Catégories
          </h2>
          <button
            onClick={() => setActiveCategory("all")}
            className="text-xs font-semibold text-[#5A2C86] flex items-center gap-1"
          >
            Voir tout <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(isActive ? "all" : cat.id)}
                className={`shrink-0 w-24 p-3 rounded-2xl border flex flex-col items-center text-center transition-all ${
                  isActive
                    ? "bg-[#5A2C86] text-white border-[#5A2C86] shadow-md"
                    : "bg-white text-slate-700 border-gray-200 hover:border-[#5A2C86]/40"
                }`}
              >
                <span className="text-2xl mb-2">{cat.icon}</span>
                <span className="text-[11px] font-medium leading-tight">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Meilleurs livres */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-serif font-bold text-slate-900 flex items-center gap-2">
            <span className="w-1 h-5 bg-[#5A2C86] rounded-full inline-block" />
            Nos Meilleurs Livres
          </h2>
          <span className="text-xs font-semibold text-[#5A2C86] flex items-center gap-1">
            Voir tout <ChevronRight size={14} />
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featured.map((book) => (
            <Link
              key={book.id}
              href={`/library/${book.id}`}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-all flex flex-col"
            >
              <div className="h-44 bg-slate-100 overflow-hidden">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-3 flex-1 flex flex-col">
                <h3 className="font-bold text-sm text-slate-900 line-clamp-1">{book.title}</h3>
                <p className="text-[11px] text-slate-500 mb-2">Par {book.author}</p>
                <div className="text-xs text-yellow-600 font-semibold mb-3">
                  ★ {book.rating} ({book.reviewsCount ? `${Math.round(book.reviewsCount / 1000)}k` : "1k"})
                </div>
                <div className="mt-auto grid grid-cols-2 gap-2">
                  <button className="flex items-center justify-center gap-1 border border-[#5A2C86] text-[#5A2C86] rounded-lg py-1.5 text-xs font-semibold">
                    ▶ Lire
                  </button>
                  <button className="flex items-center justify-center gap-1 bg-[#5A2C86] text-white rounded-lg py-1.5 text-xs font-semibold">
                    🛒 Acheter
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Feed des livres */}
      <div>
        <h2 className="text-lg font-serif font-bold text-slate-900 mb-3">
          Tous les livres ({filtered.length})
        </h2>
        <div className="space-y-4">
          {filtered.map((book) => (
            <div
              key={book.id}
              className="bg-white border border-gray-200 rounded-2xl p-4 flex gap-4 hover:shadow-sm transition-all"
            >
              <Link href={`/library/${book.id}`} className="w-24 sm:w-28 shrink-0">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-36 object-cover rounded-xl shadow-sm"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{book.author}</span>
                      {book.verified && (
                        <span className="w-4 h-4 bg-blue-500 text-white rounded-full text-[9px] flex items-center justify-center">✓</span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400">{book.authorRole || "Auteur"}</p>
                  </div>
                </div>
                <Link href={`/library/${book.id}`}>
                  <h3 className="font-bold text-base text-slate-900 mt-1 line-clamp-2 hover:text-[#5A2C86]">
                    {book.title}
                  </h3>
                </Link>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1">{book.description}</p>
                <div className="mt-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-purple-100 text-[#5A2C86]">
                    {book.tags?.[0] || book.category}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Heart size={13} /> {book.likes || "1,2 K"}</span>
                    <span className="flex items-center gap-1"><MessageCircle size={13} /> {book.comments || 120}</span>
                    <Share2 size={13} />
                  </div>
                  <Link
                    href={`/library/${book.id}`}
                    className="inline-flex items-center gap-1 bg-[#4B1F7A] hover:bg-[#38155c] text-white px-4 py-1.5 rounded-full text-xs font-semibold transition-colors"
                  >
                    Lire <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}