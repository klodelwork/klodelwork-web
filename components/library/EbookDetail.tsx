"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Share2, MoreHorizontal, Star, Users, Play,
  ShoppingCart, Download, Globe, FileText, Crown, ArrowRight
} from "lucide-react";
import { ebooks } from "@/data/ebooks";

export default function EbookDetail({ id }: { id: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"about" | "reviews" | "excerpt">("about");

  const book = ebooks.find((e) => e.id === id);

  if (!book) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-500 mb-4">Ce livre est introuvable.</p>
        <button
          onClick={() => router.push("/library")}
          className="text-[#5A2C86] font-semibold"
        >
          Retour à la librairie
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-10">
      {/* Barre supérieure */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-slate-700 hover:bg-gray-50"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-slate-700">
            <Share2 size={18} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-slate-700">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* En-tête livre */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-1">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full rounded-2xl shadow-lg object-cover max-h-96"
          />
        </div>
        <div className="md:col-span-2 flex flex-col justify-center">
          <h1 className="text-2xl md:text-4xl font-serif font-bold text-slate-900 mb-1">
            {book.title}
          </h1>
          {book.subtitle && (
            <p className="text-[#5A2C86] font-medium mb-4">{book.subtitle}</p>
          )}

          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-700">
              {book.author.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900 flex items-center gap-1">
                Par {book.author}
                {book.verified && (
                  <span className="w-4 h-4 bg-blue-500 text-white rounded-full text-[9px] flex items-center justify-center">
                    ✓
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-500">
                {book.authorRole || "Auteur"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-4">
            <span className="flex items-center gap-1 font-semibold text-yellow-600">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              {book.rating} ({book.reviewsCount?.toLocaleString("fr-FR") || "1 200"} avis)
            </span>
            <span className="flex items-center gap-1">
              <Users size={16} className="text-slate-400" />{" "}
              {book.readersCount || "10 000+"} lecteurs
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {(book.tags || [book.category]).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-purple-50 text-[#5A2C86] text-xs font-medium border border-purple-100"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 border-2 border-[#5A2C86] text-[#5A2C86] py-3 rounded-xl font-bold hover:bg-purple-50 transition-colors">
              <Play size={18} /> Lire
            </button>
            <button className="flex items-center justify-center gap-2 bg-[#5A2C86] hover:bg-[#4a2170] text-white py-3 rounded-xl font-bold transition-colors shadow-md">
              <ShoppingCart size={18} /> Acheter • {(book.price / 1000).toFixed(0)} $
            </button>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="flex gap-6 border-b border-gray-200 mb-6">
        {[
          { id: "about", label: "À propos" },
          {
            id: "reviews",
            label: `Avis (${book.reviewsCount ? Math.round(book.reviewsCount / 1000) + "k" : "1k"})`,
          },
          { id: "excerpt", label: "Extraits" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 text-sm font-semibold transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? "border-[#5A2C86] text-[#5A2C86]"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenu des onglets */}
      {activeTab === "about" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">
              Description
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              {book.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#f9fafb] border border-gray-100 rounded-xl p-4 flex items-center gap-3">
              <FileText size={20} className="text-[#5A2C86]" />
              <div>
                <div className="text-[11px] text-slate-400">Format</div>
                <div className="text-sm font-semibold text-slate-800">
                  {book.format || "E-book (PDF)"}
                </div>
              </div>
            </div>
            <div className="bg-[#f9fafb] border border-gray-100 rounded-xl p-4 flex items-center gap-3">
              <Download size={20} className="text-[#5A2C86]" />
              <div>
                <div className="text-[11px] text-slate-400">Taille</div>
                <div className="text-sm font-semibold text-slate-800">
                  {book.size || "2.5 Mo"}
                </div>
              </div>
            </div>
            <div className="bg-[#f9fafb] border border-gray-100 rounded-xl p-4 flex items-center gap-3">
              <Globe size={20} className="text-[#5A2C86]" />
              <div>
                <div className="text-[11px] text-slate-400">Langue</div>
                <div className="text-sm font-semibold text-slate-800">
                  {book.language || "Français"}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#2A1147] to-[#5A2C86] rounded-2xl p-5 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Crown size={26} className="text-[#FFC107]" />
              <div>
                <div className="font-bold text-sm">
                  Rejoignez des milliers d'utilisateurs
                </div>
                <div className="text-xs text-white/80">
                  qui se forment et réussissent avec KlodelWork.
                </div>
              </div>
            </div>
            <Link
              href="/library"
              className="w-10 h-10 rounded-full bg-[#FFC107] text-black flex items-center justify-center shrink-0"
            >
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="bg-[#f9fafb] border border-gray-100 rounded-2xl p-8 text-center text-slate-500 text-sm">
          Les avis détaillés seront disponibles en Phase 2 avec le backend.
        </div>
      )}

      {activeTab === "excerpt" && (
        <div className="bg-[#f9fafb] border border-gray-100 rounded-2xl p-6 text-slate-700 text-sm leading-relaxed italic">
          “{book.excerpt || "Un extrait de ce livre apparaîtra ici prochainement."}”
        </div>
      )}
    </div>
  );
}