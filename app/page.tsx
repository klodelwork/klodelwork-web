"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { hasCompletedOnboarding } from "@/lib/onboarding-storage";

export default function RootPage() {
  const router = useRouter();
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // On laisse le logo s'afficher ~1,2 s puis on lance la redirection
    const fadeOut = setTimeout(() => setFade(true), 1200);
    const redirect = setTimeout(() => {
      if (hasCompletedOnboarding()) {
        router.replace("/library");
      } else {
        router.replace("/onboarding");
      }
    }, 1500);

    return () => {
      clearTimeout(fadeOut);
      clearTimeout(redirect);
    };
  }, [router]);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center bg-white transition-opacity duration-300 ${
        fade ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Logo KlodeWork */}
      <img
        src="/klodework-logo.jpeg"
        alt="KlodeWork"
        className="w-44 md:w-56 h-auto object-contain select-none"
        draggable={false}
      />

      {/* Petit spinner discret */}
      <div className="mt-6 w-6 h-6 border-2 border-[#6C00FF] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}