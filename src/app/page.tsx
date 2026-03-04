import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/ui/section-header';
import { Carousel3D } from '@/components/home/Carousel3D';
import { CheckCircle2, TrendingUp, ShieldCheck, Target, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      {/* HERO SECTION */}
      <section className="relative min-h-[95vh] flex items-center px-6 lg:px-12 py-20 overflow-hidden premium-bg-hero">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-reveal [animation-delay:200ms]">
            <div className="flex items-center gap-2 mb-6 text-[#C6FF00] font-bold text-sm uppercase tracking-widest bg-[#C6FF00]/10 w-fit px-4 py-1.5 rounded-full border border-[#C6FF00]/20">
              <MapPin size={16} />
              <span>Studio digital Haute-Loire</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-headline font-bold text-white mb-8 leading-[1.05] tracking-tight">
              Transformez votre <span className="text-[#C6FF00] glow-lemon">image</span> en levier de croissance.
            </h1>
            
            <p className="text-xl text-[#A8B3C7] mb-10 max-w-lg leading-relaxed font-medium">
              Une identité visuelle floue freine votre développement commercial. Nous structurons votre présence digitale pour transformer vos visiteurs en clients qualifiés.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                { label: "Identité de marque par votre graphiste Haute-Loire", icon: CheckCircle2 },
                { label: "Création site internet Haute-Loire orienté conversion", icon: CheckCircle2 },
                { label: "Reportage par un photographe professionnel Haute-Loire", icon: CheckCircle2 },
                { label: "Stratégie locale avec votre studio digital Haute-Loire", icon: CheckCircle2 }
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-white/90 font-medium">
                  <item.icon className="text-[#C6FF00]" size={20} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-5">
              <Button size="lg" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-2xl px-10 py-8 text-xl font-bold h-auto transition-all hover:scale-105 hover:-translate-y-1 shadow-[0_10px_30px_rgba(198,255,0,0.35)]" asChild>
                <Link href="/contact">Démarrer mon projet</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-[#C6FF00] text-[#C6FF00] hover:bg-[#C6FF00]/10 rounded-2xl px-10 py-8 text-xl font-bold h-auto transition-all" asChild>
                <Link href="/realisations">Voir nos résultats</Link>
              </Button>
            </div>

            <p className="mt-8 text-white/40 text-sm font-medium italic border-l-2 border-[#C6FF00]/30 pl-4">
              Partenaire stratégique des PME locales — Haute-Loire (43).
            </p>
          </div>
          
          <div className="relative animate-reveal [animation-delay:400ms] hidden lg:block">
            <div className="relative aspect-[4/3] luminous-frame">
              <Image 
                src="https://picsum.photos/seed/pixora-hero/1200/900" 
                alt="Studio Pixora Mockup"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#05070B]/40 to-transparent" />
            </div>
            {/* Float Element */}
            <div className="absolute -bottom-8 -left-8 bg-[#0E1422] border border-[#C6FF00]/30 p-8 rounded-2xl shadow-2xl animate-bounce-slow">
              <p className="text-[#C6FF00] font-headline font-bold text-3xl">+150%</p>
              <p className="text-white/60 text-xs font-bold uppercase tracking-wider">Conversion moyenne</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLÉMATIQUE */}
      <section className="bg-[#0A0F1F] py-32 px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-[#C6FF00]/20 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-20">
            <SectionHeader 
              title="Pourquoi votre image vous freine peut-être." 
              subtitle="Une identité floue ou une communication incohérente ralentissent votre développement. Les PME locales ont besoin de structure."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Crédibilité", icon: ShieldCheck, desc: "Rassurez vos partenaires et clients dès le premier regard." },
              { title: "Clarté", icon: Target, desc: "Un message simple et efficace pour une compréhension immédiate." },
              { title: "Conversion", icon: TrendingUp, desc: "Transformez vos visiteurs en clients actifs." }
            ].map((item) => (
              <div key={item.title} className="p-10 surface-card flex flex-col items-start gap-6 group">
                <div className="p-4 rounded-xl bg-[#05070B] border border-white/5 group-hover:border-[#C6FF00]/50 transition-colors">
                  <item.icon className="text-[#C6FF00]" size={32} />
                </div>
                <h3 className="text-2xl font-headline font-bold text-white">{item.title}</h3>
                <p className="text-[#A8B3C7] leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISES */}
      <section className="py-32 px-6 lg:px-12 bg-[#05070B] relative">
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Expertises & Performance." 
            centered
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {[
              { 
                title: "Identité visuelle", 
                benefit: "Distinguez-vous avec un système graphique pro et cohérent.",
                items: ["Logo & Charte", "Supports Print", "Brand Book"]
              },
              { 
                title: "Web Design", 
                benefit: "Un outil de vente moderne, rapide et optimisé SEO.",
                items: ["UX/UI Design", "Développement", "Référencement"]
              },
              { 
                title: "Photographie", 
                benefit: "Humanisez votre image et valorisez vos produits.",
                items: ["Corporate", "Packshot", "Reportage"]
              }
            ].map((expertise) => (
              <div key={expertise.title} className="surface-card p-12 flex flex-col h-full group">
                <h3 className="text-3xl font-headline font-bold text-white mb-6 group-hover:text-[#C6FF00] transition-colors leading-tight">
                  {expertise.title}
                </h3>
                <p className="text-[#A8B3C7] mb-10 flex-grow font-medium text-lg leading-relaxed">
                  {expertise.benefit}
                </p>
                <ul className="space-y-4 mb-12">
                  {expertise.items.map(i => (
                    <li key={i} className="text-white/60 flex items-center gap-3 font-medium">
                      <div className="w-2 h-2 rounded-full bg-[#C6FF00]" />
                      {i}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full border-[#C6FF00]/30 hover:border-[#C6FF00] text-[#C6FF00] py-6 text-lg font-bold rounded-xl group-hover:bg-[#C6FF00]/10" asChild>
                  <Link href="/services">Découvrir l'expertise</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ÉTUDES DE CAS */}
      <section className="py-32 px-6 lg:px-12 bg-[#0A0F1F] overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-[#C6FF00]/10" />
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Projets concrets. Résultats." 
            centered
          />
          <Carousel3D />
          <div className="text-center mt-20">
            <Button size="lg" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-2xl px-16 py-8 text-xl font-bold h-auto shadow-2xl transition-all hover:scale-105" asChild>
              <Link href="/realisations">Voir toutes les réalisations</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-32 px-6 lg:px-12 bg-[#C6FF00] relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl lg:text-8xl font-headline font-bold text-[#05070B] mb-10 leading-none">
            Prêt à structurer votre image ?
          </h2>
          <p className="text-2xl text-[#05070B]/70 mb-12 max-w-2xl mx-auto font-medium">
            Parlons de vos enjeux et transformons votre présence digitale en levier de croissance concret.
          </p>
          <Button size="lg" className="bg-[#05070B] text-white hover:bg-[#05070B]/90 rounded-2xl px-16 py-8 text-2xl font-bold h-auto shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all hover:scale-105" asChild>
            <Link href="/contact">Démarrer mon projet</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
