export interface ActionLink {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "text";
}

export interface SocialLink {
  label: string;
  shortLabel: string;
  href: string;
}

export interface BrandInfo {
  title: string;
  subtitle: string;
}

export interface HeaderContent {
  brand: BrandInfo;
  navigation: ActionLink[];
  scheduleLink: ActionLink;
  phone: ActionLink;
  socials: SocialLink[];
  cta: ActionLink;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ContentCard {
  title: string;
  text: string;
}

export interface FormField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
}

export interface FormContent {
  anchorId: string;
  badge: string;
  title: string;
  description: string;
  fields: FormField[];
  button: ActionLink;
  disclaimer: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  description: string;
  description_2: string;
  bullets: string[];
  primaryAction: ActionLink;
  secondaryAction: ActionLink;
  stats: StatItem[];
  visualCards: ContentCard[];
  form: FormContent;
}

export interface PrincipleItem {
  index: string;
  title: string;
  text: string;
}

export interface AboutContent {
  id: string;
  label: string;
  title: string;
  description: string;
  principles: PrincipleItem[];
}

export interface ProgramCategory {
  title: string;
  caption: string;
  accent: string;
  directions: string[];
}

export interface FeaturedProgram {
  title: string;
  description: string;
  note: string;
}

export interface ProgramsContent {
  id: string;
  label: string;
  title: string;
  description: string;
  categories: ProgramCategory[];
  featured: FeaturedProgram[];
  cta: ActionLink;
}

export interface TeacherItem {
  name: string;
  role: string;
  expertise: string;
  achievements: string[];
  action: ActionLink;
}

export interface TeachersContent {
  id: string;
  label: string;
  title: string;
  description: string;
  items: TeacherItem[];
}

export interface OfferItem {
  title: string;
  meta: string;
  text: string;
  action: ActionLink;
}

export interface OffersContent {
  id: string;
  label: string;
  title: string;
  description: string;
  cards: OfferItem[];
}

export interface RentContent {
  id: string;
  label: string;
  title: string;
  description: string;
  features: string[];
  action: ActionLink;
}

export interface ContactCardContent {
  title: string;
  lines: string[];
}

export interface MapNote {
  title: string;
  text: string;
}

export interface ContactsContent {
  id: string;
  label: string;
  title: string;
  description: string;
  cards: ContactCardContent[];
  mapNote: MapNote;
  form: FormContent;
}

export interface FooterContent {
  brand: BrandInfo;
  text: string;
  links: ActionLink[];
  socials: SocialLink[];
  copyright: string;
}

export interface HomePageContent {
  meta: {
    title: string;
    description: string;
  };
  header: HeaderContent;
  hero: HeroContent;
  about: AboutContent;
  programs: ProgramsContent;
  teachers: TeachersContent;
  offers: OffersContent;
  rent: RentContent;
  contacts: ContactsContent;
  footer: FooterContent;
}
