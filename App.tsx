
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Globe, Settings, Users, BarChart, ShieldCheck, 
  MapPin, Phone, Mail, FileText, CheckCircle, ArrowRight, Loader2, Sparkles,
  Zap, Eye, Lock, Droplets, Flame, Recycle, Bug, Truck, HeartHandshake,
  ChevronRight
} from 'lucide-react';
import { 
  NAV_ITEMS, HARD_SERVICES_LIST, SOFT_SERVICES_LIST, SECTORS, CASE_STUDIES 
} from './constants';
import { Language } from './types';
import { generateFacilityAudit } from './services/gemini';
import { 
  BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area 
} from 'recharts';

// --- UI Components ---

const SectionTitle: React.FC<{ 
  title: string; 
  subtitle?: string; 
  centered?: boolean;
  dark?: boolean;
}> = ({ title, subtitle, centered, dark }) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    <h2 className={`text-3xl md:text-5xl font-extrabold font-heading mb-4 tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
    <div className={`h-1.5 w-24 bg-blue-600 mb-6 ${centered ? 'mx-auto' : ''}`} />
    {subtitle && (
      <p className={`text-lg md:text-xl ${dark ? 'text-slate-400' : 'text-slate-600'} max-w-3xl ${centered ? 'mx-auto' : ''} leading-relaxed font-light`}>
        {subtitle}
      </p>
    )}
  </div>
);

const Navbar: React.FC<{ 
  lang: Language; 
  setLang: (l: Language) => void;
  scrolled: boolean;
}> = ({ lang, setLang, scrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-2xl py-3 border-b border-slate-100' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-12 h-12 bg-blue-600 flex items-center justify-center rounded-xl shadow-lg group-hover:bg-blue-700 transition-colors duration-300">
              <span className="text-white font-black text-2xl tracking-tighter italic">A</span>
            </div>
            <div className="flex flex-col">
              <span className={`text-2xl font-black font-heading tracking-tight leading-none ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}>
                AXIS<span className="text-blue-500 font-light">FACILITY</span>
              </span>
              <span className={`text-[10px] font-bold tracking-[0.2em] uppercase mt-1 ${
                scrolled ? 'text-slate-500' : 'text-blue-400'
              }`}>Expert Management</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-blue-500 relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-500 after:transition-all hover:after:w-full ${
                  scrolled ? 'text-slate-700' : 'text-slate-300'
                }`}
              >
                {item.label[lang]}
              </a>
            ))}
            <button 
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full border transition-all ${
                scrolled ? 'border-slate-300 text-slate-700 hover:bg-slate-50' : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <Globe size={14} />
              <span className="text-xs font-black uppercase">{lang}</span>
            </button>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={scrolled ? 'text-slate-900' : 'text-white'}
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white shadow-2xl border-t border-slate-100 animate-in slide-in-from-top-4">
          <div className="px-6 py-8 space-y-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="block text-lg font-bold text-slate-800 hover:text-blue-600 transition-colors border-b border-slate-50 pb-2"
                onClick={() => setIsOpen(false)}
              >
                {item.label[lang]}
              </a>
            ))}
            <button 
              onClick={() => { setLang(lang === 'fr' ? 'en' : 'fr'); setIsOpen(false); }}
              className="w-full text-left py-2 font-bold text-blue-600 flex items-center"
            >
              <Globe size={18} className="mr-3" />
              {lang === 'fr' ? 'Switch to English' : 'Passer en Français'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('fr');
  const [scrolled, setScrolled] = useState(false);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<{diagnostic: string[], strategy: string} | null>(null);
  const [auditInputs, setAuditInputs] = useState({ sector: 'Corporate', problem: '' });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditInputs.problem.trim()) return;
    setAuditLoading(true);
    const result = await generateFacilityAudit(auditInputs.sector, auditInputs.problem, lang);
    setAuditResult(result);
    setAuditLoading(false);
  };

  const chartData = [
    { name: 'Q1', budget: 120, spent: 105, savings: 15 },
    { name: 'Q2', budget: 120, spent: 98, savings: 22 },
    { name: 'Q3', budget: 110, spent: 92, savings: 18 },
    { name: 'Q4', budget: 110, spent: 85, savings: 25 },
  ];

  const t = (key: string) => {
    const d: Record<string, Record<Language, string>> = {
      heroTitle: { fr: 'L’Expertise FM Intégrée au Service de votre Performance.', en: 'Integrated FM Expertise Serving Your Performance.' },
      heroSub: { fr: 'AXIS FACILITY optimise vos infrastructures et sécurise vos environnements de travail. Un pilotage stratégique basé sur la donnée pour maîtriser vos OPEX.', en: 'AXIS FACILITY optimizes your infrastructure and secures your workplace. Data-driven strategic steering to master your OPEX.' },
      hardTitle: { fr: 'Maintenance & Hard Services', en: 'Maintenance & Hard Services' },
      hardSub: { fr: 'Maîtrise technique et maintenance critique de vos actifs.', en: 'Technical mastery and critical maintenance of your assets.' },
      softTitle: { fr: 'Services aux Occupants & Soft Services', en: 'Occupant Services & Soft Services' },
      softSub: { fr: 'Hospitality et environnement de travail de haute qualité.', en: 'High quality hospitality and workspace environment.' },
      kpiTitle: { fr: 'Pilotage, Budget & Reporting', en: 'Steering, Budget & Reporting' },
      kpiSub: { fr: 'Nous transformons vos données de maintenance en outils d’aide à la décision.', en: 'We transform your maintenance data into decision-making tools.' },
    };
    return d[key]?.[lang] || key;
  };

  const getHardIcon = (title: string) => {
    if (title.includes('CVC')) return <Zap />;
    if (title.includes('Électricité')) return <Settings />;
    if (title.includes('Sécurité') || title.includes('CCTV')) return <Eye />;
    if (title.includes('Plomberie')) return <Droplets />;
    if (title.includes('Incendie')) return <Flame />;
    return <FileText />;
  };

  const getSoftIcon = (title: string) => {
    if (title.includes('Hygiène') || title.includes('Nettoyage')) return <ShieldCheck />;
    if (title.includes('Pest')) return <Bug />;
    if (title.includes('Consommables')) return <Truck />;
    if (title.includes('Déchets')) return <Recycle />;
    if (title.includes('Hospitality')) return <HeartHandshake />;
    return <Users />;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
      <Navbar lang={lang} setLang={setLang} scrolled={scrolled} />

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center bg-slate-950 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20 scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full mb-8 animate-in slide-in-from-bottom-4">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-blue-400 text-xs font-black uppercase tracking-widest">Partenaire Stratégique ISO 41001</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading text-white leading-[0.95] mb-8 animate-in slide-in-from-bottom-8 duration-700">
              {t('heroTitle')}
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-12 leading-relaxed font-light animate-in slide-in-from-bottom-12 duration-700">
              {t('heroSub')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 animate-in slide-in-from-bottom-16 duration-700">
              <a href="#contact" className="px-10 py-5 bg-blue-600 text-white font-black rounded-2xl shadow-2xl shadow-blue-500/30 hover:bg-blue-700 hover:-translate-y-1 transition-all text-center uppercase tracking-widest text-sm">
                {lang === 'fr' ? 'Diagnostic Gratuit' : 'Free Audit'}
              </a>
              <a href="#performance" className="px-10 py-5 bg-white/10 text-white border border-white/20 font-black rounded-2xl hover:bg-white/20 transition-all text-center uppercase tracking-widest text-sm backdrop-blur-md">
                {lang === 'fr' ? 'Nos Indicateurs' : 'Our Indicators'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000" 
                  alt="Management" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-blue-600 p-10 rounded-3xl text-white shadow-2xl hidden md:block">
                <p className="text-5xl font-black mb-1">15+</p>
                <p className="text-xs font-bold uppercase tracking-widest">Ans d'Expertise</p>
              </div>
            </div>
            <div>
              <SectionTitle 
                title="AXIS FACILITY" 
                subtitle={lang === 'fr' 
                  ? "Une structure spécialisée dans le Facility Management intégré, dédiée à la gestion, l’optimisation et la sécurisation des environnements de travail."
                  : "A specialized structure in integrated Facility Management, dedicated to managing, optimizing and securing work environments."
                }
              />
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg font-light">
                <p>
                  {lang === 'fr' 
                    ? "Nous accompagnons les entreprises dans le pilotage de leurs installations techniques et de leurs services aux occupants, avec une approche structurée, orientée performance, continuité de service et maîtrise des coûts."
                    : "We support companies in the steering of their technical installations and occupant services, with a structured approach focused on performance, service continuity and cost control."
                  }
                </p>
                <p>
                  {lang === 'fr'
                    ? "Notre mission est claire : garantir des infrastructures fiables, des services maîtrisés et des décisions basées on des indicateurs mesurables."
                    : "Our mission is clear: to guarantee reliable infrastructure, controlled services and decisions based on measurable indicators."
                  }
                </p>
                <div className="flex items-center space-x-4 pt-6">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <ShieldCheck size={24} />
                  </div>
                  <span className="font-bold text-slate-900 uppercase tracking-widest text-sm">Conformité ISO & Risques HSE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hard Services */}
      <section id="hard-services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title={t('hardTitle')} subtitle={t('hardSub')} centered />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HARD_SERVICES_LIST[lang].map((service, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-200 transition-all group">
                <div className="w-14 h-14 bg-slate-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {getHardIcon(service.title)}
                </div>
                <h3 className="text-xl font-black mb-4 uppercase tracking-tight">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
                <div className="mt-8 flex items-center text-blue-600 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  En savoir plus <ChevronRight size={14} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Services */}
      <section id="soft-services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title={t('softTitle')} subtitle={t('softSub')} centered />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SOFT_SERVICES_LIST[lang].map((service, i) => (
              <div key={i} className="flex space-x-6 p-8 rounded-3xl border border-slate-50 hover:bg-slate-50 transition-colors">
                <div className="shrink-0 w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  {getSoftIcon(service.title)}
                </div>
                <div>
                  <h3 className="text-lg font-black mb-2 uppercase tracking-tight">{service.title}</h3>
                  <p className="text-slate-500 text-sm">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance & Pilotage Dashboard */}
      <section id="performance" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 translate-x-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle title={t('kpiTitle')} subtitle={t('kpiSub')} dark />
          
          <div className="grid lg:grid-cols-12 gap-12 items-center mt-20">
            <div className="lg:col-span-7 bg-slate-800/50 backdrop-blur-md rounded-3xl p-10 border border-slate-700 shadow-2xl">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xl font-bold flex items-center">
                  <BarChart className="mr-3 text-blue-500" /> OPEX vs Savings (K€)
                </h3>
                <div className="flex space-x-4 text-xs font-bold uppercase tracking-widest">
                  <span className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2" /> Budget</span>
                  <span className="flex items-center"><span className="w-2 h-2 bg-emerald-500 rounded-full mr-2" /> Realised</span>
                </div>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="budget" stroke="#3b82f6" fillOpacity={1} fill="url(#colorBudget)" strokeWidth={3} />
                    <Area type="monotone" dataKey="spent" stroke="#10b981" fillOpacity={1} fill="url(#colorSpent)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                <h4 className="text-blue-500 font-black text-xs uppercase tracking-[0.3em] mb-4">Gouvernance Stratégique</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {lang === 'fr' 
                    ? "Gestion budgétaire OPEX / CAPEX précise avec des revues trimestrielles de performance et optimisation continue des contrats fournisseurs."
                    : "Precise OPEX / CAPEX budget management with quarterly performance reviews and continuous optimization of supplier contracts."
                  }
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800 p-4 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase font-bold">SLAs Hit Rate</p>
                    <p className="text-2xl font-black text-emerald-400">99.2%</p>
                  </div>
                  <div className="bg-slate-800 p-4 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase font-bold">Compl. Legal</p>
                    <p className="text-2xl font-black text-blue-400">100%</p>
                  </div>
                </div>
              </div>
              <button className="w-full py-5 bg-white text-slate-900 font-black rounded-2xl flex items-center justify-center hover:bg-blue-50 transition-colors uppercase tracking-widest text-xs">
                Accéder au Portail Client <ChevronRight className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Hook */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white relative z-10">
          <div className="lg:flex items-center gap-20">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <h2 className="text-4xl font-black font-heading mb-6 flex items-center italic">
                <Sparkles className="mr-3" /> AXIS Intelligence
              </h2>
              <p className="text-xl text-blue-100 mb-10 font-light leading-relaxed">
                Notre assistant IA analyse vos problématiques de maintenance pour proposer une stratégie immédiate de réduction des risques et des coûts.
              </p>
              <form onSubmit={handleAudit} className="flex gap-4">
                <input 
                  type="text" 
                  value={auditInputs.problem}
                  onChange={(e) => setAuditInputs({...auditInputs, problem: e.target.value})}
                  placeholder={lang === 'fr' ? "ex: Coûts élec trop élevés..." : "e.g., High electric costs..."}
                  className="flex-1 bg-white/10 border border-white/30 text-white placeholder:text-blue-200 rounded-2xl px-6 py-4 outline-none focus:bg-white/20 transition-all"
                />
                <button 
                  disabled={auditLoading}
                  className="bg-white text-blue-600 font-black px-8 rounded-2xl shadow-xl hover:-translate-y-1 transition-all disabled:opacity-50"
                >
                  {auditLoading ? <Loader2 className="animate-spin" /> : 'Analyse'}
                </button>
              </form>
            </div>
            
            <div className="lg:w-1/2">
              {auditResult ? (
                <div className="bg-white rounded-3xl p-10 text-slate-900 shadow-2xl animate-in zoom-in-95">
                  <h4 className="font-black text-blue-600 uppercase text-[10px] tracking-[0.3em] mb-6">Diagnostic Opérationnel</h4>
                  <div className="space-y-4 mb-8">
                    {auditResult.diagnostic.map((d, i) => (
                      <div key={i} className="flex items-start">
                        <CheckCircle size={18} className="text-emerald-500 mt-1 mr-4 shrink-0" />
                        <p className="text-sm font-medium text-slate-700">{d}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-6 border-t border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Stratégie AXIS</p>
                    <p className="text-sm italic text-slate-600 font-serif leading-relaxed">"{auditResult.strategy}"</p>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-white/30 rounded-3xl h-64 flex flex-col items-center justify-center text-blue-200">
                  <BarChart size={48} className="mb-4 opacity-50" />
                  <p className="text-sm font-bold uppercase tracking-widest">En attente de diagnostic...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Step Section */}
      <section id="methodology" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Notre Méthodologie" centered />
          <div className="grid md:grid-cols-4 gap-4 relative">
             <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10" />
             {[
               { id: '01', title: 'Audit', desc: 'Analyse et inventaire technique.' },
               { id: '02', title: 'Planification', desc: 'Stratégie de maintenance et SLAs.' },
               { id: '03', title: 'Pilotage', desc: 'Exécution et reporting live.' },
               { id: '04', title: 'Amélioration', desc: 'Optimisation continue OPEX.' }
             ].map((step, idx) => (
               <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:border-blue-600 transition-colors">
                 <span className="text-4xl font-black text-blue-100 block mb-4 group-hover:text-blue-600 transition-colors">{step.id}</span>
                 <h4 className="text-lg font-black uppercase mb-2">{step.title}</h4>
                 <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid md:grid-cols-5">
            <div className="md:col-span-2 bg-slate-900 p-12 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-black mb-6 italic">Contactez un Expert.</h3>
                <p className="text-slate-400 mb-12 font-light">Demandez un audit gratuit de vos infrastructures pour identifier vos gisements d’économie.</p>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center"><Phone size={18} /></div>
                    <span className="font-bold">+221 77 587 72 64</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center"><Mail size={18} /></div>
                    <span className="font-bold">baymdou3@gmail.com</span>
                  </div>
                </div>
              </div>
              <div className="pt-12 border-t border-slate-800">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Siège Social</p>
                <p className="text-sm mt-2">88 Avenue des Champs-Élysées, 75008 Paris</p>
              </div>
            </div>
            
            <form className="md:col-span-3 p-12 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Nom Complet</label>
                  <input type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-blue-500 transition-colors" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Société</label>
                  <input type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-blue-500 transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Type de Projet</label>
                <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-blue-500 transition-colors">
                  <option>Maintenance Hard Services</option>
                  <option>Facility Management Intégré</option>
                  <option>Hospitality & Soft Services</option>
                  <option>Efficacité Énergétique</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Message</label>
                <textarea rows={4} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-blue-500 transition-colors" placeholder="Décrivez votre besoin..."></textarea>
              </div>
              <button type="submit" className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all uppercase tracking-widest text-sm shadow-xl">
                Envoyer ma Demande
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-slate-500 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center justify-center space-x-2 mb-8 opacity-50">
             <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center"><span className="text-white font-bold italic text-xs">A</span></div>
             <span className="font-black text-white tracking-tighter">AXIS FACILITY</span>
           </div>
           <p className="text-xs uppercase tracking-widest mb-4">© 2024 AXIS FACILITY Management. Excellence Opérationnelle & Performance.</p>
           <div className="flex justify-center space-x-8 text-[10px] font-bold uppercase tracking-widest">
             <a href="#" className="hover:text-white">Confidentialité</a>
             <a href="#" className="hover:text-white">Conformité HSE</a>
             <a href="#" className="hover:text-white">Legal</a>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
