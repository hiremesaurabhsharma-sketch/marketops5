export type ThemeColor = 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky' | 'violet' | 'slate';
export type LayoutStyle = 'modern_bento' | 'minimal_elegant' | 'bold_neo';
export type FontPairing = 'Plus Jakarta Sans & JetBrains Mono' | 'Open Sans & Lato' | 'Montserrat & Roboto' | 'Playfair Display & Open Sans';

export interface ServiceItem {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  features: string[];
  enabled: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export interface ValueCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  results: string[];
  metricValue: string;
  metricLabel: string;
  imageUrl: string;
  enabled: boolean;
}

export interface WebsiteConfig {
  businessName: string;
  tagline: string;
  logoIcon: string;
  themeColor: ThemeColor;
  primaryColor: ThemeColor;
  secondaryColor: ThemeColor;
  fontPairing: FontPairing;
  layoutStyle: LayoutStyle;
  
  // Hero section
  heroHeading: string;
  heroSubheading: string;
  heroButtonText: string;

  // About Us section
  aboutHeading: string;
  aboutStory: string;
  aboutTeamHeading: string;
  team: TeamMember[];
  values: ValueCard[];

  // Services list
  services: ServiceItem[];

  // Case Studies list
  caseStudies: CaseStudyItem[];

  // Contact Info
  email: string;
  phone: string;
  address: string;
  hours: string;
  footerLinks: {
    label: string;
    url: string;
  }[];
}

export interface SubmittedLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  submittedAt: string;
  status: 'new' | 'contacted' | 'archived';
}
