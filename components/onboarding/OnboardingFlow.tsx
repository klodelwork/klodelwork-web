"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import RoleStep from "./RoleStep";
import InterestStep from "./InterestStep";
import type { UserRole } from "@/data/onboarding";
import type { CategoryId } from "@/data/categories";
import { saveOnboarding } from "@/lib/onboarding-storage";

export default function OnboardingFlow() {
  const router = useRouter();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [role, setRole] = useState<UserRole | null>(null);
  const [interests, setInterests] = useState<CategoryId[]>([]);

  const toggleInterest = (id: CategoryId) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const canContinue =
    step === 0 || (step === 1 && role !== null) || (step === 2 && interests.length > 0);

  const handleNext = () => {
    if (step === 2 && role) {
      saveOnboarding({ role, interests, completedAt: new Date().toISOString() });
      router.push("/library");
      return;
    }
    if (step < 2) setStep((step + 1) as 0 | 1 | 2);
  };

  const handleBack = () => {
    if (step > 0) setStep((step - 1) as 0 | 1 | 2);
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] flex flex-col">
      {/* Header */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-center px-4">
        <div className="flex items-center gap-2 font-bold text-lg text-slate-900">
          <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white text-sm">K</div>
          KlodelWork
        </div>
      </header>

      {/* Progress */}
      <div className="max-w-4xl mx-auto w-full px-4 pt-6">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-[#FFC107]" : "bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">
          {step === 0 && (
            <div className="text-center max-w-2xl mx-auto">
              <div className="w-20 h-20 bg-[#FFC107] rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles size={36} className="text-black" />
              </div>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
                Bienvenue sur KlodelWork
              </h1>
              <p className="text-slate-600 text-base md:text-lg mb-8 leading-relaxed">
                La plateforme où les créateurs africains publient, vendent et font découvrir leurs ebooks, formations, recettes, romans et bien plus. Découvrez un catalogue unique, ou lancez votre propre studio de création.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <div className="bg-white p-4 rounded-2xl border border-gray-200">
                  <div className="text-2xl mb-2">📚</div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Librairie publique</h3>
                  <p className="text-xs text-slate-500">Explorez des centaines de produits numériques classés par catégories.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-200">
                  <div className="text-2xl mb-2">🎨</div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Studio Créateur</h3>
                  <p className="text-xs text-slate-500">Rédigez, mettez en page, publiez et vendez vos créations.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-200">
                  <div className="text-2xl mb-2">💸</div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Monétisation</h3>
                  <p className="text-xs text-slate-500">Mobile Money, cartes bancaires, abonnements Pro et boosts de visibilité.</p>
                </div>
              </div>
            </div>
          )}

          {step === 1 && <RoleStep selected={role} onSelect={setRole} />}
          {step === 2 && <InterestStep selected={interests} onToggle={toggleInterest} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              step === 0 ? "text-gray-300 cursor-not-allowed" : "text-slate-600 hover:bg-gray-100"
            }`}
          >
            <ArrowLeft size={16} /> Retour
          </button>
          <button
            onClick={handleNext}
            disabled={!canContinue}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              canContinue
                ? "bg-[#FFC107] hover:bg-[#e0a800] text-black shadow-sm"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {step === 0 ? "Commencer" : step === 2 ? "Entrer dans la Librairie" : "Continuer"}
            <ArrowRight size={16} />
          </button>
        </div>
      </footer>
    </div>
  );
}