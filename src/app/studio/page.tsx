import { SectionHeader } from '@/components/ui/section-header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Target, Zap, ShieldCheck, UserCheck, MessageSquare, ArrowRight, LayoutGrid, BarChart3, Users2 } from 'lucide-react';

export default function StudioPage() {
  return (
    <div className="py-20 px-6 lg:px-12 bg-[#05070B]">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <div className="animate-reveal">
            <SectionHeader 
              title="Le studio qui structure votre image." 
              subtitle="PIXORA accompagne les PME de Haute-Loire dans la création de systèmes visuels et digitaux performants. Nous transformons votre savoir-faire en levier de croissance concret."
            />
            <div className="flex flex-wrap gap-8 mt-12">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#C6FF00]/10 rounded-lg"><MapPin className="text-[#C6FF00]" size={20} /></div>
                <span className="text-white/60 font-medium">Haute-Loire (43)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#C6FF00]/10 rounded-lg"><Users2 className="text-[#C6FF00]" size={20} /></div>
                <span className="text-white/60 font-medium">Partenaire PME</span>
              </div>
            </div>
          </div>
          <div className="relative animate-reveal [animation-delay:200ms]">
            <div className="aspect-[4/5] luminous-frame overflow-hidden">
              <Image 
                src="https://picsum.photos/seed/pix-studio-team/800/1000" 
                alt="Studio Pixora" 
                fill 
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                data-ai-hint="creative team"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 surface-card p-6 border-[#C6FF00]/30 shadow-2xl">
              <p className="text-[#C6FF00] font-headline font-bold text-2xl tracking-tighter uppercase">Exigence & Performance</p>
              <p className="text-white/40 text-xs font-bold uppercase">Signature Studio</p>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-40">
          <div className="surface-card p-12 lg:col-span-2 bg-gradient-to-br from-[#0E1422] to-[#0A0F1F]">
            <h3 className="text-3xl font-headline font-bold text-white mb-8">Notre Vision</h3>
            <p className="text-xl text-[#A8B3C7] leading-relaxed mb-6 font-medium">
              Nous croyons que la puissance du design et du digital ne doit pas être réservée aux grandes métropoles. Les PME de notre territoire possèdent des savoir-faire exceptionnels qui méritent une visibilité à la hauteur de leur expertise.
            </p>
            <p className="text-xl text-[#A8B3C7] leading-relaxed font-medium">
              PIXORA est né de cette volonté : devenir le partenaire structurant qui apporte la rigueur du design premium et la performance technologique au service de la Haute-Loire.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {[
              { label: "Proximité", icon: MapPin, desc: "Ancrage local fort." },
              { label: "Exigence", icon: Zap, desc: "Qualité sans compromis." },
              { label: "Transparence", icon: MessageSquare, desc: "Échanges directs et honnêtes." }
            ].map(item => (
              <div key={item.label} className="surface-card p-8 flex items-center gap-6">
                <div className="p-4 bg-[#05070B] border border-white/5 rounded-xl"><item.icon className="text-[#C6FF00]" size={24} /></div>
                <div>
                  <h4 className="font-headline font-bold text-white uppercase text-xs tracking-widest">{item.label}</h4>
                  <p className="text-white/40 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Method */}
        <div className="mb-40">
          <SectionHeader title="Comment on travaille" centered />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-white/5 -z-10" />
            {[
              { step: "01", title: "Audit & Immersion", desc: "Comprendre vos enjeux business et analyser votre marché local." },
              { step: "02", title: "Stratégie Créative", desc: "Définir l'axe de différenciation qui vous rendra unique." },
              { step: "03", title: "Conception Premium", desc: "Produire des visuels et outils digitaux à haute valeur ajoutée." },
              { step: "04", title: "Déploiement & ROI", desc: "Lancer vos outils et mesurer leur impact sur votre croissance." }
            ].map((item, idx) => (
              <div key={idx} className="surface-card p-10 text-center flex flex-col items-center group">
                <div className="w-12 h-12 rounded-full bg-[#05070B] border border-[#C6FF00]/30 flex items-center justify-center text-[#C6FF00] font-headline font-bold mb-6 group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <h4 className="text-xl font-headline font-bold text-white mb-4">{item.title}</h4>
                <p className="text-[#A8B3C7] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why PIXORA Section */}
        <div className="mb-40">
          <SectionHeader title="Pourquoi nous choisir" centered />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Expertise Locale", desc: "Nous connaissons les codes du marché en Haute-Loire.", icon: LayoutGrid },
              { title: "Focus Résultats", desc: "Chaque pixel est pensé pour servir votre conversion.", icon: BarChart3 },
              { title: "Qualité Studio", desc: "Un rendu haut de gamme pour vous différencier.", icon: ShieldCheck },
              { title: "Accompagnement", desc: "Nous sommes vos partenaires, pas de simples exécutants.", icon: UserCheck }
            ].map(item => (
              <div key={item.title} className="surface-card p-8 flex flex-col items-start gap-6 border-none bg-[#0E1422]/50 hover:bg-[#0E1422] transition-colors">
                <item.icon className="text-[#C6FF00]" size={32} />
                <h4 className="text-lg font-headline font-bold text-white uppercase tracking-tight">{item.title}</h4>
                <p className="text-[#A8B3C7] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Behind the scenes Gallery */}
        <div className="mb-40">
          <SectionHeader title="Dans les coulisses" centered subtitle="Le processus de création au cœur du studio." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 aspect-[16/9] luminous-frame relative overflow-hidden group">
              <Image src="https://picsum.photos/seed/pix-work-1/1200/800" alt="Process 1" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" data-ai-hint="design process" />
            </div>
            <div className="aspect-square luminous-frame relative overflow-hidden group">
              <Image src="https://picsum.photos/seed/pix-work-2/800/800" alt="Process 2" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" data-ai-hint="photo studio" />
            </div>
            <div className="aspect-square luminous-frame relative overflow-hidden group">
              <Image src="https://picsum.photos/seed/pix-work-3/800/800" alt="Process 3" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" data-ai-hint="web interface" />
            </div>
            <div className="md:col-span-2 aspect-[16/9] luminous-frame relative overflow-hidden group">
              <Image src="https://picsum.photos/seed/pix-work-4/1200/800" alt="Process 4" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" data-ai-hint="sketch logo" />
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="p-16 surface-card border-[#C6FF00]/10 bg-gradient-to-br from-[#0E1422] to-[#05070B] text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-[#C6FF00]/20" />
          <div className="max-w-3xl mx-auto">
            <h3 className="text-4xl font-headline font-bold text-white mb-6">Prêt à collaborer avec un studio exigeant ?</h3>
            <p className="text-xl text-[#A8B3C7] mb-12 font-medium">
              Nous ne sommes pas de simples exécutants, nous sommes vos partenaires de croissance. Parlons de vos enjeux et structurons votre image.
            </p>
            <Button size="lg" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-2xl px-16 py-8 text-2xl font-bold h-auto shadow-2xl transition-all hover:scale-105" asChild>
              <Link href="/contact" className="flex items-center gap-3">
                Démarrer la discussion <ArrowRight size={24} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
