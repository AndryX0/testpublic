import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Testimonial } from "@/types";
import { fadeUp } from "@/lib/motion";

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <motion.figure variants={fadeUp} className="glass rounded p-7 shadow-soft">
      <div className="flex items-center gap-1">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-[var(--rose)] text-[var(--rose)]" />
        ))}
      </div>
      <blockquote className="mt-4 font-display text-lg leading-snug text-balance">
        "{t.quote}"
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid place-items-center h-10 w-10 rounded-full bg-[var(--rose)] text-white text-sm font-medium">
          {t.initials}
        </span>
        <span className="text-sm">
          <span className="block font-medium">{t.name}</span>
          <span className="block text-xs text-muted-foreground">{t.role}</span>
        </span>
      </figcaption>
    </motion.figure>
  );
}
