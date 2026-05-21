import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { TESTIMONIALS } from "@/data/testimonials";
import { fadeIn, stagger } from "@/lib/motion";
import testimonialImage from "@/assets/testimonial-nails.jpg";

export function Testimonials() {
  return (
    <section id="avis" className="py-24 lg:py-32 bg-[var(--blush)]/30">
      <Container className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left visual */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeIn}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] rounded overflow-hidden shadow-luxe">
            <img
              src={testimonialImage}
              alt="Élèves de l'académie"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -top-5 -right-3 glass rounded px-4 py-3 shadow-soft flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[var(--rose)]" />
            <span className="text-xs font-medium">+2500 transformations</span>
          </div>
          <div className="absolute -bottom-5 -left-3 glass rounded px-4 py-3 shadow-soft flex items-center gap-2">
            <Heart className="h-4 w-4 fill-[var(--rose)] text-[var(--rose)]" />
            <span className="text-xs font-medium">98% recommandent</span>
          </div>
        </motion.div>

        {/* Right cards */}
        <div className="lg:col-span-7">
          <SectionTitle
            eyebrow="Résultats réels"
            title="Elles ont changé de vie grâce à nos"
            highlight="formations."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid sm:grid-cols-2 gap-5"
          >
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}