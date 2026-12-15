"use client";

import { categories, type CategoryId } from "@/data/categories";

interface InterestStepProps {
  selected: CategoryId[];
  onToggle: (id: CategoryId) => void;
}

export default function InterestStep({ selected, onToggle }: InterestStepProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-2">
          Qu'aimez-vous lire ?
        </h2>
        <p className="text-slate-500 text-sm md:text-base">
          Sélectionnez un ou plusieurs centres d'intérêt. Vous pourrez les modifier plus tard.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {categories.map((cat) => {
          const isSelected = selected.includes(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => onToggle(cat.id)}
              className={`flex flex-col items-center text-center p-4 rounded-xl border-2 transition-all ${
                isSelected
                  ? "border-[#FFC107] bg-[#FFFBEB] shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <span className="text-xs font-medium text-slate-700">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}