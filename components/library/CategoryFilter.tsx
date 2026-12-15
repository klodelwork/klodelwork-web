"use client";

import { categories, type CategoryId } from "@/data/categories";

interface CategoryFilterProps {
  active: CategoryId | "all";
  onChange: (cat: CategoryId | "all") => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onChange("all")}
        className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
          active === "all"
            ? "bg-slate-900 text-white border-slate-900"
            : "bg-white text-slate-600 border-gray-200 hover:border-gray-300"
        }`}
      >
        Tout
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
            active === cat.id
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-600 border-gray-200 hover:border-gray-300"
          }`}
        >
          <span>{cat.icon}</span>
          {cat.label}
        </button>
      ))}
    </div>
  );
}