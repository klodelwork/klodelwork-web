"use client";

import { roles, type UserRole } from "@/data/onboarding";

interface RoleStepProps {
  selected: UserRole | null;
  onSelect: (role: UserRole) => void;
}

export default function RoleStep({ selected, onSelect }: RoleStepProps) {
  return (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-2">
          Qui êtes-vous sur KlodelWork ?
        </h2>
        <p className="text-slate-500 text-sm md:text-base">
          Choisissez votre profil pour personnaliser votre expérience.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {roles.map((role) => {
          const isSelected = selected === role.id;
          return (
            <button
              key={role.id}
              onClick={() => onSelect(role.id)}
              className={`text-left p-6 rounded-2xl border-2 transition-all ${
                isSelected
                  ? "border-[#FFC107] bg-[#FFFBEB] shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="text-3xl mb-3">{role.icon}</div>
              <h3 className="font-bold text-slate-900 mb-1">{role.label}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{role.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}