import { SectionHeader } from '@/components/ui/section-header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { MapPin, Target, Zap, ShieldCheck, UserCheck, MessageSquare } from 'lucide-react';

export default function StudioPage() {
  return (
    <div className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="PIXORA — Studio image & digital" 
          subtitle="Aider les PME locales à structurer leur image pour en faire un levier de croissance concret et durable."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="surface-card p-12 border-[#C6FF00]/5 bg-[#0A0F1F]">
            <h3 className="text-2xl font-headline font-bold text-white mb-6">Notre Vision</h3>
            <p className="text-[#A8B3C7] leading-relaxed mb-6">
              Nous croyons que la puissance du digital ne doit pas être réservée aux grandes métropoles. Les PME de la Haute-Loire possèdent des savoir-faire exceptionnels qui méritent une visibilité à la hauteur de leur expertise.
            </p>
            <p className="text-[#A8B3C7] leading-relaxed">
              PIXORA est né de cette volonté : devenir le partenaire structurant qui apporte la rigueur du design premium et la performance technologique au service du territoire.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Proximité", icon: MapPin },
              { label: "Exigence", icon: Zap },
              { label: "Transparence", icon: MessageSquare },
              { label: "Résultats", icon: Target }
            ].map(item => (
              <div key={item.label} className="surface-card p-8 text-center flex flex-col items-center justify-center gap-4">
                <item.icon className="text-[#C6FF00]" size={32} />
                <span className="font-headline font-bold text-white uppercase text-xs tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-32">
          <SectionHeader title="Comment on travaille" centered />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Clarté", desc: "Nous simplifions les messages complexes pour les rendre impactants." },
              { title: "Structure", desc: "Chaque pixel et chaque ligne de code ont une fonction stratégique." },
              { title: "Performance", desc: "Nous mesurons l'impact de nos actions pour garantir un ROI." }
            ].map(item => (
              <div key={item.title} className="text-center">
                <h4 className="text-2xl font-headline font-bold text-[#C6FF00] mb-4">{item.title}</h4>
                <p className="text-[#A8B3C7] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 surface-card border-[#C6FF00]/10 bg-gradient-to-br from-[#0E1422] to-[#05070B]">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-headline font-bold text-white mb-6">Prêt à collaborer avec un studio exigeant ?</h3>
            <p className="text-[#A8B3C7] mb-10">
              Nous ne sommes pas de simples exécutants, nous sommes vos partenaires de croissance.
            </p>
            <Button size="lg" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-xl px-12" asChild>
              <Link href="/contact">Démarrer la discussion</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
