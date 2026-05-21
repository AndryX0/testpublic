import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LuxButton } from "@/components/ui/LuxButton";
import { fadeUp, stagger } from "@/lib/motion";

export function CTABanner() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative overflow-hidden rounded gradient-rose px-8 sm:px-12 lg:px-16 py-14 lg:py-20 shadow-luxe"
        >
          {/* Decorative floating blurs */}
          <div className="absolute -top-20 -left-10 h-80 w-80 rounded-full bg-white/30 blur-3xl" />
          <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[var(--rose-deep)]/30 blur-3xl" />

          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <motion.span
                variants={fadeUp}
                className="text-[11px] uppercase tracking-[0.3em] text-foreground/70"
              >
                3 jours pour changer votre avenir
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance"
              >
                Formation Prothésiste Ongulaire
              </motion.h2>
              <motion.div variants={fadeUp} className="mt-5 flex items-baseline gap-4">
                <span className="font-display text-5xl">300€</span>
                <span className="text-base text-foreground/60 line-through">
                  au lieu de 600€
                </span>
              </motion.div>
              <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-3">
                <LuxButton size="lg" variant="dark">
                  Réserver maintenant <ArrowRight className="h-4 w-4" />
                </LuxButton>
                <span className="inline-flex items-center gap-2 text-sm text-foreground/70 px-2">
                  <Check className="h-4 w-4" /> Support inclus
                </span>
                <span className="inline-flex items-center gap-2 text-sm text-foreground/70 px-2">
                  <Check className="h-4 w-4" /> Certification
                </span>
              </motion.div>
              <motion.p
                variants={fadeUp}
                className="mt-6 text-xs text-foreground/60"
              >
                Places limitées par session (8 personnes max)
              </motion.p>
            </div>

            {/* Floating discount badge */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <motion.div
                initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
                whileInView={{ scale: 1, opacity: 1, rotate: -10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid place-items-center h-44 w-44 sm:h-52 sm:w-52 rounded-full bg-white shadow-luxe"
              >
                <div className="absolute inset-2 rounded-full border border-dashed border-[var(--rose)]/40" />
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    Offre spéciale
                  </p>
                  <p className="font-display text-5xl text-[var(--rose-deep)] mt-1">
                    -50€
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
                    jusqu'au 31 mai
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}