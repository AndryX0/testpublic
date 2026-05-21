import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LuxButton } from "@/components/ui/LuxButton";
import { ProductCard } from "@/components/cards/ProductCard";
import { PRODUCTS } from "@/data/products";
import { stagger } from "@/lib/motion";

export function Boutique() {
  return (
    <section id="boutique" className="py-24 lg:py-32 bg-background">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
          <SectionTitle
            eyebrow="Boutique professionnelle"
            title="Tout le matériel pour"
            highlight="réussir."
          />
          <LuxButton variant="ghost">
            Voir toute la boutique <ArrowRight className="h-4 w-4" />
          </LuxButton>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRODUCTS.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}