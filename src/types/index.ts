export interface Formation {
  slug: string;
  title: string;
  duration: string;
  price: string;
  image: string;
  badge?: string;
  bullets: string[];
}

export interface Product {
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  rating: number;
  quote: string;
  initials: string;
}

export interface NavItem {
  label: string;
  href: string;
}