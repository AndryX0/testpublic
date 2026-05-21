import type { Formation } from "@/types";
import imgOngulaire from "@/assets/formation-ongulaire.jpg";
import imgCilsClassic from "@/assets/formation-cils-classic.jpg";
import imgCilsVolume from "@/assets/formation-cils-volume.jpg";
import imgNailart from "@/assets/formation-nailart.jpg";
import imgBusiness from "@/assets/formation-business.jpg";

export const FORMATIONS: Formation[] = [
  {
    slug: "prothesiste-ongulaire",
    title: "Prothésiste Ongulaire",
    duration: "2 jours intensifs",
    price: "300€",
    image: imgOngulaire,
    badge: "Best-Seller",
    bullets: [
      "Pose gel + chablon",
      "Babyboomer & French",
      "French parfaite",
      "Finitions professionnelles",
    ],
  },
  {
    slug: "cils-classic",
    title: "Cils : Pose Cil à Cil",
    duration: "Formation débutante",
    price: "350€",
    image: imgCilsClassic,
    bullets: [
      "Maîtrise de la pose cil à cil",
      "Isolation parfaite",
      "Effet naturel",
      "Kit inclus",
    ],
  },
  {
    slug: "cils-volume",
    title: "Cils : Volume Russe",
    duration: "Formation avancée",
    price: "450€",
    image: imgCilsVolume,
    bullets: [
      "Technique volume russe",
      "Éventails faits main",
      "Mapping personnalisé",
      "Kit inclus",
    ],
  },
  {
    slug: "nail-art",
    title: "Nail Art & Décorations",
    duration: "1 jour",
    price: "250€",
    image: imgNailart,
    bullets: [
      "Nail art tendance",
      "Effets spéciaux",
      "Strass, gemmes, babyboomer",
      "Atelier pratique",
    ],
  },
  {
    slug: "business",
    title: "Business & Branding",
    duration: "100% en ligne",
    price: "200€",
    image: imgBusiness,
    bullets: [
      "Création activité",
      "Stratégie Instagram",
      "Tarification & clients",
      "Personal branding",
    ],
  },
];