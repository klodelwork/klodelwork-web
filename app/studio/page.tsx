"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft, X, Zap, PlusCircle, Network, Package,
  CreditCard, ShoppingCart, Users, Video, Lightbulb, MessageCircle
} from "lucide-react";
import SocialStats from "@/components/studio/SocialStats";
import CreatorTools from "@/components/studio/CreatorTools";
import Monetization from "@/components/studio/Monetization";

export default function StudioPage() {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <>
      {/* Bannière Jaune */}
      {showBanner && (
        <div className="bg-[#FFC107] rounded-xl p-5 md:p-6 mb-8 relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="pr-10 md:pr-6">
            <h2 className="text-lg md:text-xl font-bold text-black mb-1">
              Installez l'application KlodelWork
            </h2>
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
        <p className="text-slate-500 text-sm md:text-base">
          La journée est bien partie. Que diriez-vous d'une nouvelle promotion ?
        </p>
      </div>

      {/* Boutons d'action rapide */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:border-slate-300 whitespace-nowrap shadow-sm">
          <Zap size={16} className="text-purple-500" /> Demander à Intellia
        </button>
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

      {/* 3 Cartes de Statistiques (Ventes) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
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

      {/* Statistiques sociales */}
      <SocialStats />

      {/* Monétisation (Boost + Pro) */}
      <Monetization />

      {/* Outils de création */}
      <CreatorTools />

      {/* Produits les plus vendus */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-slate-900">Produits les plus vendus</h3>
            <p className="text-sm text-slate-500">
              Vos produits les plus vendus basés sur le total des ventes.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 bg-white"
          >
            Voir tout
          </Link>
        </div>
        <div className="bg-gray-100 rounded-xl p-12 flex items-center justify-center border border-gray-200">
          <p className="text-gray-500 font-medium">Aucune donnée disponible</p>
        </div>
      </div>

      {/* Communauté */}
      <div className="mb-10">
        <div className="mb-4">
          <h3 className="font-bold text-slate-900">Communauté</h3>
          <p className="text-sm text-slate-500">
            Connectez-vous avec des créateurs, apprenez de nouvelles compétences et aidez à façonner l'avenir de KlodelWork.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#f9fafb] border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mb-4">
              <Video size={20} />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">Rejoignez-nous sur Youtube</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Découvrez des vidéos pratiques pour apprendre à utiliser KlodelWork
            </p>
          </div>
          <div className="bg-[#f9fafb] border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-slate-200 text-slate-700 rounded-full flex items-center justify-center mb-4">
              <Users size={20} />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">Rejoignez notre Hub</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Rejoignez la communauté d'entraide des créateurs KlodelWork
            </p>
          </div>
          <div className="bg-[#f9fafb] border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-4">
              <Lightbulb size={20} />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">Partagez vos suggestions</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Vos suggestions nous aident à améliorer KlodelWork
            </p>
          </div>
          <div className="bg-[#f9fafb] border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <MessageCircle size={20} />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">Rejoignez-nous sur WhatsApp</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Rejoignez notre canal WhatsApp
            </p>
          </div>
        </div>
      </div>
    </>
  );
}