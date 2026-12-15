"use client";

import { Users, Eye, Heart, TrendingUp, Crown } from "lucide-react";

const stats = [
  { label: "Abonnés", value: "0", icon: Users, color: "bg-purple-100 text-purple-600" },
  { label: "Vues totales", value: "0", icon: Eye, color: "bg-blue-100 text-blue-600" },
  { label: "Clients fidèles", value: "0", icon: Heart, color: "bg-pink-100 text-pink-600" },
  { label: "Croissance", value: "0%", icon: TrendingUp, color: "bg-green-100 text-green-600" },
];

export default function SocialStats() {
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-slate-900">Statistiques sociales</h3>
          <p className="text-sm text-slate-500">Votre audience et votre croissance sur KlodelWork.</p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFFBEB] border border-[#FFC107]/40 rounded-full text-xs font-semibold text-[#5A2C86]">
          <Crown size={14} className="text-[#FFC107]" /> Mode Pro
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white p-5 rounded-2xl border border-gray-200">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                <Icon size={20} />
              </div>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-xs text-slate-500 font-medium mt-1">{stat.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}