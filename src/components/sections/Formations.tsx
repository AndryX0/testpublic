import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LuxButton } from "@/components/ui/LuxButton";
import { FormationCard } from "@/components/cards/FormationCard";
import { FORMATIONS } from "@/data/formations";
import { stagger } from "@/lib/motion";
import { TrustBar } from "./TrustBar";

export function FormationsSection() {
  return (
    <section id="formations" className="py-24 lg:py-32 bg-background ">
      <Container>
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
          <SectionTitle
            eyebrow="Nos formations phares"
            title="Des formations concrètes pour un métier"
            highlight="rentable."
          />
          <LuxButton variant="ghost">
            Voir toutes les formations <ArrowRight className="h-4 w-4" />
          </LuxButton>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {FORMATIONS.map((f) => (
            <FormationCard key={f.slug} formation={f} />
          ))}
        </motion.div>
      </Container>

      <TrustBar />
    </section>
    
  );
}