import type { UserRole } from "@/data/onboarding";
import type { CategoryId } from "@/data/categories";

const KEY = "klodelwork_onboarding";

export interface OnboardingData {
  role: UserRole;
  interests: CategoryId[];
  completedAt: string;
}

export function saveOnboarding(data: OnboardingData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function getOnboarding(): OnboardingData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OnboardingData;
  } catch {
    return null;
  }
}

export function hasCompletedOnboarding(): boolean {
  return getOnboarding() !== null;
}

export function resetOnboarding(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}