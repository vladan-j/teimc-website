export type Brand = {
  slug: string;
  name: string;
  logo: string;
  tagline?: string;
  description?: string;
  established?: string;
};

export type Category = {
  slug: string;
  name: string;
  shortName?: string;
  description?: string;
  brand?: string;
  image?: string;
  productCount?: number;
};

export type KeyMetric = {
  label: string;
  value: string;
  unit?: string;
};

export type Characteristic = {
  text: string;
  fullWidth?: boolean;
};

export type SpecRow = {
  key: string;
  value: string;
  highlighted?: boolean;
};

export type SpecVariant = {
  id: string;
  label: string;
  emission: string;
  rows: SpecRow[];
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type Product = {
  slug: string;
  brand: string;
  category: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  heroImage: string;
  brochureUrl?: string;
  description?: string;
  specLead?: string;
  keyMetrics: KeyMetric[];
  characteristics: Characteristic[];
  specVariants: SpecVariant[];
  gallery: GalleryImage[];
  thumbSpecs?: { label: string; value: string }[];
};
