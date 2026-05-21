import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { fadeUp } from "@/lib/motion";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      variants={fadeUp}
      className="group rounded bg-white border border-foreground/[0.05] p-4 shadow-soft hover:shadow-luxe transition-all duration-500"
    >
      <div className="aspect-square rounded overflow-hidden bg-[var(--blush)]">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          width={400}
          height={400}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <h4 className="font-display text-base leading-tight">{product.title}</h4>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
            {product.subtitle}
          </p>
          <p className="mt-2 text-sm font-medium">{product.price}</p>
        </div>
        <button
          aria-label="Ajouter au panier"
          className="grid place-items-center h-10 w-10 rounded-full bg-foreground text-background hover:bg-[var(--rose)] transition-colors"
        >
          <ShoppingBag className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
