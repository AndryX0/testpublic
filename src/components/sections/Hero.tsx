import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Award, GraduationCap, ShieldCheck, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LuxButton } from "@/components/ui/LuxButton";
import { fadeUp, stagger, luxeEase } from "@/lib/motion";
import heroImage from "@/assets/hero.jpg";

const FEATURES = [
  { icon: GraduationCap, label: "Formations intensives" },
  { icon: Award, label: "Certification reconnue" },
  { icon: ShieldCheck, label: "Accompagnement perso" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Subtle mouse parallax on the hero image card
  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      setTilt({ x: x * 8, y: y * 8 });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [reduce]);

  return (
    <section id="accueil" className="relative overflow-hidden gradient-ivory pt-10 pb-24 lg:pb-32">
      {/* Floating decorative blurs */}
      <div className="pointer-events-none absolute -top-20 -left-32 h-[420px] w-[420px] rounded-full bg-[var(--rose-soft)]/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-0 h-[360px] w-[360px] rounded-full bg-[var(--nude)]/60 blur-3xl" />

      <Container className="relative grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="lg:col-span-6"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block text-[11px] uppercase tracking-[0.3em] text-[var(--rose-deep)]"
          >
            Devenez Experte
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-[44px] sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-balance"
          >
            Prothésiste{" "}
            <span className="italic text-[var(--rose)]">Ongulaire</span>
            <br />& Experte <span className="italic text-[var(--rose)]">Cils</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl text-pretty"
          >
            Formations professionnelles 100% pratiques, accessibles et rentables.
            Lancez votre activité avec confiance, élégance et expertise.
          </motion.p>

          {/* Feature badges */}
          <motion.ul
            variants={fadeUp}
            className="mt-7 flex flex-wrap gap-2.5"
          >
            {FEATURES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-foreground/[0.06] px-3.5 py-2 text-xs text-foreground/80"
              >
                <Icon className="h-3.5 w-3.5 text-[var(--rose)]" />
                {label}
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <LuxButton size="lg">
              Voir les formations <ArrowRight className="h-4 w-4" />
            </LuxButton>
            <LuxButton size="lg" variant="ghost">
              Réserver un appel
            </LuxButton>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={fadeUp} className="mt-10 flex items-center gap-5">
            <div className="flex -space-x-2.5">
              {["AS", "ML", "JK", "NV", "RP"].map((init, i) => (
                <span
                  key={init}
                  className="grid place-items-center h-9 w-9 rounded-full border-2 border-background text-[10px] font-medium text-white"
                  style={{
                    background: `oklch(${0.65 + i * 0.03} 0.12 ${15 + i * 8})`,
                  }}
                >
                  {init}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[var(--rose)] text-[var(--rose)]" />
                ))}
                <span className="ml-1.5 text-sm font-medium">4,9/5</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                +2500 élèves déjà formées avec succès
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right — image with floating cards */}
        <div ref={ref} className="lg:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: luxeEase }}
            style={{
              transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
              transition: "transform 600ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="relative aspect-[4/5] rounded overflow-hidden shadow-luxe bg-[var(--nude)]"
          >
            <img
              src={heroImage}
              alt="Formations beauté premium"
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Floating stat cards */}
          <FloatingStat
            className="absolute -left-4 top-12 sm:left-6"
            value="+2500"
            label="élèves formées"
            delay={0.4}
          />
          <FloatingStat
            className="absolute -right-3 top-1/3 sm:right-4"
            value="98%"
            label="taux de satisfaction"
            delay={0.55}
          />
          <FloatingStat
            className="absolute right-10 top-[58%] hidden sm:block"
            value="100%"
            label="pratique"
            delay={0.7}
          />

          {/* Promo card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: luxeEase, delay: 0.6 }}
            className="absolute -bottom-6 right-2 sm:right-8 glass rounded p-4 pr-5 shadow-luxe flex items-center gap-4 max-w-[300px]"
          >
            <div className="h-14 w-14 rounded overflow-hidden shrink-0">
              <img src={heroImage} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Formation Prothésiste
              </p>
              <p className="font-display text-2xl text-[var(--rose-deep)] leading-none mt-1">
                300€
              </p>
              <p className="text-[11px] text-muted-foreground mt-1">
                2 jours intensifs
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function FloatingStat({
  value,
  label,
  className,
  delay = 0,
}: {
  value: string;
  label: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: luxeEase, delay }}
      className={`glass rounded px-4 py-3 shadow-soft ${className ?? ""}`}
    >
      <p className="font-display text-xl text-foreground leading-none">{value}</p>
      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1.5">
        {label}
      </p>
    </motion.div>
  );
}