
export type Language = 'fr' | 'en';

export interface NavItem {
  id: string;
  label: { [K in Language]: string };
  href: string;
}

export interface ServiceDetail {
  title: { [K in Language]: string };
  description: { [K in Language]: string };
  items: { [K in Language]: string[] };
  icon: string;
}

export interface CaseStudy {
  id: string;
  title: { [K in Language]: string };
  sector: { [K in Language]: string };
  problem: { [K in Language]: string };
  solution: { [K in Language]: string };
  kpis: { [K in Language]: string[] };
  image: string;
}

export interface Sector {
  title: { [K in Language]: string };
  description: { [K in Language]: string };
  image: string;
}
