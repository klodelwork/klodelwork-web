"use client";

import Link from "next/link";
import { PenLine, LayoutTemplate, Download, Send, Crown } from "lucide-react";

const tools = [
  {
    title: "Rédaction",
    description: "Écrivez vos ebooks et contenus avec un éditeur riche et confortable.",
    icon: PenLine,
    color: "bg-yellow-100 text-yellow-600",
    href: "/products/create/form",
    pro: false,
  },
  {
    title: "Mise en page",
    description: "Choisissez un modèle, ajustez la couverture et prévisualisez le rendu final.",
    icon: LayoutTemplate,
    color: "bg-purple-100 text-purple-600",
    href: "#",
    pro: true,
  },
  {
    title: "Export / Import",
    description: "Importez depuis votre téléphone ou PC, exportez en PDF, EPUB ou DOCX.",
    icon: Download,
    color: "bg-blue-100 text-blue-600",
    href: "#",
    pro: true,
  },
  {
    title: "Publier",
    description: "Publiez directement votre produit dans la Librairie KlodelWork.",
    icon: Send,
    color: "bg-green-100 text-green-600",
    href: "/products/create",
    pro: false,
  },
];

export default function CreatorTools() {
  return (
    <div className="mb-10">
      <div className="mb-4">
        <h3 className="font-bold text-slate-900">Outils de création</h3>
        <p className="text-sm text-slate-500">
          Tout ce dont vous avez besoin pour créer, mettre en page et publier vos produits.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.title}
              href={tool.href}
              className="group bg-white border border-gray-200 rounded-2xl p-5 flex items-start gap-4 hover:border-gray-300 hover:shadow-sm transition-all"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${tool.color}`}>
                <Icon size={22} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-slate-900 text-sm">{tool.title}</h4>
                  {tool.pro && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFFBEB] text-[#5A2C86] border border-[#FFC107]/40">
                      <Crown size={10} className="text-[#FFC107]" /> Pro
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{tool.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}