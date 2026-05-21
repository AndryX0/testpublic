import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { fadeUp, stagger } from "@/lib/motion";
import img1 from "@/assets/formation-ongulaire.jpg";
import img2 from "@/assets/formation-cils-volume.jpg";
import img3 from "@/assets/formation-nailart.jpg";
import img4 from "@/assets/testimonial-nails.jpg";
import img5 from "@/assets/formation-business.jpg";
import img6 from "@/assets/instagram-1.jpg";

const IMAGES = [img1, img2, img3, img4, img5, img6];

export function InstagramGallery() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--rose-deep)]">
              Suivez-nous sur Instagram
            </span>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl">
              @kbeauty.academy
            </h3>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            <Instagram className="h-4 w-4" /> Voir le compte
          </a>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {IMAGES.map((src, i) => (
            <motion.a
              variants={fadeUp}
              key={i}
              href="#"
              className="group relative aspect-square overflow-hidden rounded bg-[var(--nude)]"
            >
              <img
                src={src}
                alt={`Instagram ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 grid place-items-center">
                <Instagram className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}