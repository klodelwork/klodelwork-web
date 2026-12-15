import { Star } from "lucide-react";
import type { Ebook } from "@/data/ebooks";
import { getCategoryById } from "@/data/categories";

interface EbookCardProps {
  ebook: Ebook;
}

export default function EbookCard({ ebook }: EbookCardProps) {
  const category = getCategoryById(ebook.category);
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all flex flex-col cursor-pointer">
      <div className="aspect-[3/4] bg-slate-100 relative overflow-hidden">
        <img
          src={ebook.cover}
          alt={ebook.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {category && (
          <span className={`absolute top-3 left-3 text-[10px] font-bold px-2 py-1 rounded-full ${category.color}`}>
            {category.label}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 text-sm mb-1 line-clamp-2">{ebook.title}</h3>
        <p className="text-xs text-slate-500 mb-3">par {ebook.author}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-[#5A2C86] text-sm">
            {ebook.price.toLocaleString("fr-FR")} CDF
          </span>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            {ebook.rating.toFixed(1)}
          </div>
        </div>
      </div>
    </div>
  );
}