export interface ActionLink {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "text";
}

export interface SocialLink {
  label: 'telegram' | 'vk';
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

export interface HeroSlideItem {
  id: string;
  imageSrc: string;
  title: string;
  text: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  description: string;
  description_2: string;
  slides: HeroSlideItem[];
  primaryAction: ActionLink;
  secondaryAction: ActionLink;
  stats: StatItem[];
  visualCards: ContentCard[];
  form: FormContent;
}

export interface RecruitmentContent {
  id: string;
  label: string;
  title: string;
  description: string;
  details: string[];
  action: ActionLink;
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

export interface FirstVisitContent {
  id: string;
  label: string;
  title: string;
  description: string;
  steps: PrincipleItem[];
}

export interface ClubLifeItem {
  id: string;
  imageSrc: string;
  title: string;
  caption: string;
}

export interface ClubLifeContent {
  id: string;
  label: string;
  title: string;
  description: string;
  items: ClubLifeItem[];
  cta: ActionLink;
}

export interface ProgramCategory {
  title: string;
  caption: string;
  accent: string;
  imageSrc: string;
  directions: string[];
}

export interface FeaturedProgram {
  title: string;
  description: string;
  note: string;
  imageSrc: string;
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
  legal: {
    name: string;
    inn: string;
    ogrnip: string;
    email: string;
  };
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
  recruitment: RecruitmentContent;
  about: AboutContent;
  firstVisit: FirstVisitContent;
  programs: ProgramsContent;
  teachers: TeachersContent;
  clubLife: ClubLifeContent;
  offers: OffersContent;
  rent: RentContent;
  contacts: ContactsContent;
  footer: FooterContent;
}
