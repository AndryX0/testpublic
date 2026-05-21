import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import type { Formation } from "@/types";
import { fadeUp } from "@/lib/motion";

interface Props {
  formation: Formation;
}

export function FormationCard({ formation }: Props) {
  return (
    <motion.article
      variants={fadeUp}
      className="group flex flex-col rounded bg-white border border-foreground/[0.06] overflow-hidden shadow-soft hover:shadow-luxe hover:-translate-y-1 transition-all duration-500 ease-out"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--nude)]">
        {formation.badge && (
          <span className="absolute top-3 left-3 z-10 rounded bg-primary text-background text-[10px] uppercase tracking-[0.2em] px-3 py-1.5">
            {formation.badge}
          </span>
        )}
        <img
          src={formation.image}
          alt={formation.title}
          loading="lazy"
          width={800}
          height={600}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-display text-xl leading-tight">{formation.title}</h3>
        <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          {formation.duration}
        </p>

        <p className="mt-3 font-display text-2xl text-[var(--rose-deep)]">
          {formation.price}
        </p>

        <ul className="mt-4 space-y-2 text-sm text-foreground/75">
          {formation.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <Check className="h-4 w-4 mt-0.5 text-[var(--rose)] shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <button className="mt-6 inline-flex items-center justify-between gap-2 rounded bg-[var(--blush)] text-foreground px-5 h-11 text-sm font-medium hover:bg-[var(--rose)] hover:text-white transition-colors duration-300">
          Réserver ma place
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}