"use client";

import { useEffect, useMemo, useState } from "react";
import { Library as LibraryIcon, Sparkles } from "lucide-react";
import { ebooks } from "@/data/ebooks";
import type { CategoryId } from "@/data/categories";
import SearchBar from "@/components/library/SearchBar";
import CategoryFilter from "@/components/library/CategoryFilter";
import EbookCard from "@/components/library/EbookCard";
import { getOnboarding } from "@/lib/onboarding-storage";

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");
  const [personalized, setPersonalized] = useState(false);

  useEffect(() => {
    const onboarding = getOnboarding();
    if (onboarding && onboarding.interests.length > 0) setPersonalized(true);
  }, []);

  const filtered = useMemo(() => {
    return ebooks.filter((e) => {
      const matchesSearch =
        search.trim() === "" ||
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.author.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "all" || e.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-1 flex items-center gap-3">
          <LibraryIcon size={32} className="text-[#5A2C86]" /> Librairie
        </h1>
        <p className="text-slate-500 text-sm md:text-base">
          Découvrez tous les ebooks, formations et contenus publiés sur KlodelWork.
        </p>
      </div>

      <SearchBar value={search} onChange={setSearch} />
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

      {personalized && (
        <div className="flex items-center gap-2 text-xs text-slate-600 bg-[#FFFBEB] border border-[#FFC107]/30 rounded-lg px-3 py-2">
          <Sparkles size={14} className="text-[#FFC107]" />
          Votre librairie est prête. Explorez par catégorie ou recherchez un titre.
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
          <p className="text-slate-500 font-medium">Aucun ebook ne correspond à votre recherche.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((ebook) => (
            <EbookCard key={ebook.id} ebook={ebook} />
          ))}
        </div>
      )}
    </div>
  );
}