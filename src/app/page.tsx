import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/ui/section-header';
import { Carousel3D } from '@/components/home/Carousel3D';
import { CheckCircle2, TrendingUp, ShieldCheck, Target, MapPin, Sparkles, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center px-6 lg:px-12 py-20 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#C6FF00]/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#0A0F1F] rounded-full blur-[100px] -z-10" />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-reveal [animation-delay:200ms]">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-bold text-white mb-8 leading-[1.1]">
              Structurer votre <span className="text-[#C6FF00]">image</span> pour accélérer votre croissance locale.
            </h1>
            <p className="text-xl text-[#A8B3C7] mb-10 max-w-lg leading-relaxed">
              Dans un contexte économique exigeant en Haute-Loire, les PME qui structurent leur image gagnent en crédibilité, en visibilité et en performance.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Image professionnelle claire",
                "Site internet orienté conversion",
                "Photographie valorisante",
                "Résultats mesurables"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 className="text-[#C6FF00]" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-xl px-8 py-7 text-lg font-semibold h-auto" asChild>
                <Link href="/contact">Structurer mon projet</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-[#C6FF00] text-[#C6FF00] hover:bg-[#C6FF00]/10 rounded-xl px-8 py-7 text-lg font-semibold h-auto" asChild>
                <Link href="/realisations">Nos réalisations</Link>
              </Button>
            </div>
          </div>
          
          <div className="relative animate-reveal [animation-delay:400ms] hidden lg:block">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 premium-shadow">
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
            <div className="absolute -bottom-6 -left-6 bg-[#0E1422] border border-[#C6FF00]/20 p-6 rounded-xl premium-shadow animate-bounce-slow">
              <p className="text-[#C6FF00] font-headline font-bold text-2xl">+150%</p>
              <p className="text-white/60 text-xs">Lead Conversion Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLÉMATIQUE */}
      <section className="bg-[#0A0F1F] py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <SectionHeader 
              title="Pourquoi votre image vous freine peut-être aujourd'hui." 
              subtitle="Dans un environnement économique tendu, chaque détail compte. Une identité floue, un site obsolète ou une communication incohérente peuvent ralentir votre développement. Les PME locales ont besoin d'une image structurée, cohérente et performante."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Crédibilité", icon: ShieldCheck, desc: "Rassurez vos partenaires et clients dès le premier regard." },
              { title: "Clarté", icon: Target, desc: "Un message simple et efficace pour une compréhension immédiate." },
              { title: "Conversion", icon: TrendingUp, desc: "Transformez vos visiteurs en clients actifs." }
            ].map((item) => (
              <div key={item.title} className="p-8 surface-card flex flex-col items-start gap-4 hover:border-[#C6FF00]/30 transition-all group">
                <div className="p-3 rounded-lg bg-[#05070B] border border-white/5 group-hover:border-[#C6FF00]/50 transition-colors">
                  <item.icon className="text-[#C6FF00]" size={28} />
                </div>
                <h3 className="text-xl font-headline font-bold text-white">{item.title}</h3>
                <p className="text-[#A8B3C7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISES */}
      <section className="py-24 px-6 lg:px-12 bg-[#05070B]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Des expertises au service de votre performance." 
            centered
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Identité visuelle stratégique", 
                benefit: "Distinguez-vous avec un système graphique pro et cohérent.",
                items: ["Logo & Charte", "Supports Print", "Brand Book"]
              },
              { 
                title: "Sites web performants", 
                benefit: "Un outil de vente moderne, rapide et optimisé SEO.",
                items: ["UX/UI Design", "Développement sur-mesure", "Référencement"]
              },
              { 
                title: "Photographie professionnelle", 
                benefit: "Humanisez votre image et valorisez vos produits.",
                items: ["Corporate", "Packshot produit", "Reportage métier"]
              }
            ].map((expertise) => (
              <div key={expertise.title} className="surface-card p-10 flex flex-col h-full group">
                <h3 className="text-2xl font-headline font-bold text-white mb-4 group-hover:text-[#C6FF00] transition-colors">
                  {expertise.title}
                </h3>
                <p className="text-[#A8B3C7] mb-8 flex-grow">
                  {expertise.benefit}
                </p>
                <ul className="space-y-3 mb-10">
                  {expertise.items.map(i => (
                    <li key={i} className="text-sm text-white/60 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C6FF00]" />
                      {i}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full border-[#C6FF00]/20 hover:border-[#C6FF00] text-[#C6FF00] group-hover:bg-[#C6FF00]/5" asChild>
                  <Link href="/services">Voir le service</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section className="bg-[#0A0F1F] py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Une méthode structurée orientée résultats." 
            subtitle="Nous avons conçu un processus rigoureux pour sécuriser chaque étape de votre projet digital."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Audit & diagnostic", desc: "Analyse de votre existant et identification des leviers de croissance." },
              { step: "02", title: "Stratégie & architecture", desc: "Planification des interfaces et de la narration de votre marque." },
              { step: "03", title: "Production maîtrisée", desc: "Design et développement avec des standards de qualité premium." },
              { step: "04", title: "Déploiement & optimisation", desc: "Mise en ligne et suivi des performances en continu." }
            ].map((s) => (
              <div key={s.step} className="relative pt-12">
                <span className="absolute top-0 left-0 text-5xl font-headline font-black text-[#C6FF00]/10">{s.step}</span>
                <h4 className="text-xl font-headline font-bold text-white mb-4 relative z-10">{s.title}</h4>
                <p className="text-[#A8B3C7] text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ÉTUDES DE CAS */}
      <section className="py-24 px-6 lg:px-12 bg-[#05070B] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Des projets concrets. Des résultats mesurables." 
            centered
          />
          <Carousel3D />
          <div className="text-center mt-12">
            <Button size="lg" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-xl px-12" asChild>
              <Link href="/realisations">Voir toutes les réalisations</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ANCRAGE LOCAL */}
      <section className="bg-[#0A0F1F] py-24 px-6 lg:px-12 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader 
              title="Un partenaire local. Une vision digitale moderne." 
              subtitle="Basé en Haute-Loire, PIXORA accompagne les PME locales avec une approche structurée et stratégique, adaptée au territoire."
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { title: "Proximité", icon: MapPin },
                { title: "Exigence", icon: Sparkles },
                { title: "Transparence", icon: Zap }
              ].map(item => (
                <div key={item.title} className="p-6 surface-card text-center border-none">
                  <item.icon className="mx-auto text-[#C6FF00] mb-4" size={32} />
                  <p className="font-headline font-bold text-white uppercase text-xs tracking-widest">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            <Image 
              src="https://picsum.photos/seed/haute-loire/800/600" 
              alt="Haute-Loire Business" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#C6FF00]/10 mix-blend-overlay" />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 px-6 lg:px-12 bg-[#C6FF00]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-[#05070B] mb-8">
            Prêt à structurer votre image ?
          </h2>
          <p className="text-lg text-[#05070B]/80 mb-10 max-w-2xl mx-auto">
            Parlons de vos enjeux et de la manière dont nous pouvons transformer votre présence digitale pour en faire un levier de croissance concret.
          </p>
          <Button size="lg" className="bg-[#05070B] text-white hover:bg-[#05070B]/90 rounded-xl px-12 py-8 text-xl font-bold h-auto shadow-2xl" asChild>
            <Link href="/contact">Démarrer mon projet</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
