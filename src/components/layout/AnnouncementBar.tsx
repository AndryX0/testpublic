import { Sparkles } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 w-full bg-foreground text-background">
      <div className="mx-auto flex items-center justify-center gap-2 px-4 py-2.5 text-[11.5px] sm:text-xs tracking-[0.18em] uppercase">
        <Sparkles className="h-3.5 w-3.5 text-[var(--rose-soft)]" />
        <span className="hidden sm:inline opacity-90">Offre de lancement</span>
        <span className="opacity-100">
          —50% sur toutes nos formations jusqu'au 31 Mai
        </span>
      </div>
    </div>
  );
}