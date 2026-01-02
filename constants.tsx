
import { NavItem, Sector, CaseStudy } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: { fr: 'Accueil', en: 'Home' }, href: '#' },
  { id: 'about', label: { fr: 'À Propos', en: 'About' }, href: '#about' },
  { id: 'hard-services', label: { fr: 'Hard Services', en: 'Hard Services' }, href: '#hard-services' },
  { id: 'soft-services', label: { fr: 'Soft Services', en: 'Soft Services' }, href: '#soft-services' },
  { id: 'performance', label: { fr: 'Performance', en: 'Performance' }, href: '#performance' },
  { id: 'methodology', label: { fr: 'Méthodologie', en: 'Methodology' }, href: '#methodology' },
  { id: 'contact', label: { fr: 'Contact', en: 'Contact' }, href: '#contact' },
];

export const HARD_SERVICES_LIST = {
  fr: [
    { title: 'CVC / HVAC', desc: 'Climatisation, Chauffage et Ventilation critique.' },
    { title: 'Électricité', desc: 'Courants forts et faibles, maintenance TGBT.' },
    { title: 'Sécurité Électronique', desc: 'Vidéosurveillance (CCTV), Contrôle d’accès, Anti-intrusion.' },
    { title: 'Plomberie', desc: 'Réseaux hydrauliques et gestion des fluides.' },
    { title: 'Sécurité Incendie', desc: 'Maintenance SSI, colonnes sèches et extincteurs.' },
    { title: 'Énergie', desc: 'Audit et optimisation de la consommation énergétique.' }
  ],
  en: [
    { title: 'CVC / HVAC', desc: 'Critical Air Conditioning, Heating and Ventilation.' },
    { title: 'Electricity', desc: 'High and low voltage, LV Switchboard maintenance.' },
    { title: 'Electronic Security', desc: 'CCTV, Access Control, Intrusion detection.' },
    { title: 'Plumbing', desc: 'Hydraulic networks and fluid management.' },
    { title: 'Fire Security', desc: 'Fire system maintenance, dry risers and extinguishers.' },
    { title: 'Energy', desc: 'Audit and optimization of energy consumption.' }
  ]
};

export const SOFT_SERVICES_LIST = {
  fr: [
    { title: 'Hygiène', desc: 'Nettoyage industriel et tertiaire de haute précision.' },
    { title: 'Pest Control', desc: 'Dératisation, désinsectisation et traçabilité.' },
    { title: 'Consommables', desc: 'Gestion des stocks et approvisionnements.' },
    { title: 'Déchets', desc: 'Collecte, tri sélectif et valorisation.' },
    { title: 'Hospitality', desc: 'Accueil, conciergerie et services aux occupants.' },
    { title: 'Pilotage', desc: 'Coordination et gouvernance des prestataires.' }
  ],
  en: [
    { title: 'Hygiene', desc: 'High-precision industrial and corporate cleaning.' },
    { title: 'Pest Control', desc: 'Deratization, disinsectization and traceability.' },
    { title: 'Consumables', desc: 'Inventory management and procurement.' },
    { title: 'Waste', desc: 'Collection, sorting and recycling.' },
    { title: 'Hospitality', desc: 'Reception, concierge and occupant services.' },
    { title: 'Steering', desc: 'Supplier coordination and governance.' }
  ]
};

export const SECTORS: Sector[] = [
  {
    title: { fr: 'Bureaux & Sièges', en: 'Offices & HQs' },
    description: { fr: 'Environnements de travail haute performance.', en: 'High performance workplaces.' },
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: { fr: 'Industrie & Énergie', en: 'Industry & Energy' },
    description: { fr: 'Continuité de service sur sites critiques.', en: 'Service continuity on critical sites.' },
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: { fr: 'Secteur Bancaire', en: 'Banking Sector' },
    description: { fr: 'Sécurité et conformité réglementaire stricte.', en: 'Strict security and regulatory compliance.' },
    image: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&q=80&w=800'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    title: { fr: 'Optimisation OPEX - Parc Tertiaire', en: 'OPEX Optimization - Corporate Park' },
    sector: { fr: 'Asset Management', en: 'Asset Management' },
    problem: { fr: 'Absence de visibilité sur les coûts de maintenance et pannes fréquentes.', en: 'Lack of visibility on maintenance costs and frequent breakdowns.' },
    solution: { fr: 'Mise en place d’un pilotage FM intégré et GMAO centralisée.', en: 'Implementation of integrated FM steering and centralized CMMS.' },
    kpis: { fr: ['-22% de réduction OPEX', 'Zéro arrêt critique'], en: ['-22% OPEX reduction', 'Zero critical downtime'] },
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
  }
];
