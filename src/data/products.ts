import type { Product } from "@/types";
import kitOngulaire from "@/assets/product-kit-ongulaire.jpg";
import kitCils from "@/assets/product-kit-cils.jpg";
import lamp from "@/assets/product-lamp.jpg";

export const PRODUCTS: Product[] = [
  {
    slug: "kit-prothesiste",
    title: "Kit Prothésiste",
    subtitle: "Complet",
    price: "89,90€",
    image: kitOngulaire,
  },
  {
    slug: "kit-cils",
    title: "Kit Cil à Cil",
    subtitle: "Complet",
    price: "69,90€",
    image: kitCils,
  },
  {
    slug: "lampe-uv-led",
    title: "Lampe UV/LED",
    subtitle: "Professionnelle",
    price: "49,90€",
    image: lamp,
  },
];