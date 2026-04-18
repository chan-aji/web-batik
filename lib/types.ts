import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type HeroPanel = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image?: string;
  theme: "maroon" | "olive";
};

export type CollectionItem = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image?: string;
  theme: "cream" | "maroon" | "dark" | "olive";
  size: "compact" | "wide" | "tall";
};

export type CategoryItem = {
  title: string;
  description: string;
  href: string;
  image: string;
};

export type FeatureItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type GalleryItem = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  theme: "cream" | "maroon" | "olive" | "dark";
  featured?: boolean;
};

export type TestimonialItem = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export type FooterLinkGroup = {
  title: string;
  links: NavItem[];
};
