import { SectionHeader } from '@/components/ui/section-header';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, Palette, Monitor, Camera, ArrowRight, Target, Zap, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Nos Services — Pixora',
  description: 'Identité visuelle, Sites Web et Photographie pro. Des services conçus pour les PME en Haute-Loire.',
};

export default function ServicesPage() {
  const services = [
    {
      id: "branding",
      title: "Identité visuelle stratégique",
      icon: Palette,
      heroImage: "https://picsum.photos/seed/pix-branding-hero/1200/600",
      problem: "Votre image actuelle est floue, vieillissante ou ne reflète plus la qualité de vos prestations. Vous manquez de crédibilité face à de nouveaux concurrents.",
      approach: "Nous créons un système graphique cohérent et mémorable. Au-delà du logo, nous bâtissons un langage visuel qui exprime votre positionnement et rassure vos clients.",
      deliverables: [
        { title: "Logo & Signes", desc: "Un emblème unique et déclinable." },
        { title: "Charte Graphique", desc: "Règles d'usage, typos et couleurs." },
        { title: "Brand Book", desc: "Le guide de votre nouvelle identité." },
        { title: "Supports Print", desc: "Cartes, papeterie et signalétique." }
      ],
      caseStudy: {
        title: "Atelier du Bois",
        problem: "Positionnement trop artisanal, freine les ventes haut de gamme.",
        solution: "Refonte identité premium + shooting métier.",
        result: "+40% sur le panier moyen constaté."
      },
      faqs: [
        { q: "Combien de temps dure un projet d'identité ?", a: "En moyenne 3 à 5 semaines selon la complexité." },
        { q: "Est-ce que j'ai tous les fichiers à la fin ?", a: "Oui, vous recevez un kit complet (HD, web, vectoriel) pour tous les usages." }
      ]
    },
    {
      id: "web",
      title: "Sites web performants",
      icon: Monitor,
      heroImage: "https://picsum.photos/seed/pix-web-hero/1200/600",
      problem: "Votre site est invisible sur Google, obsolète sur mobile ou ne génère aucun contact qualifié. Il dessert votre image plus qu'il ne vous aide.",
      approach: "Conception centrée sur la conversion et l'expérience utilisateur (UX). Nous créons des outils de vente rapides, sécurisés et optimisés pour le référencement local.",
      deliverables: [
        { title: "Webdesign UX/UI", desc: "Interface moderne et intuitive." },
        { title: "Développement", desc: "Code propre, rapide et responsive." },
        { title: "Optimisation SEO", desc: "Structure pensée pour Google." },
        { title: "Maintenance", desc: "Hébergement et mises à jour incluses." }
      ],
      caseStudy: {
        title: "Transports du Puy",
        problem: "Site non responsive, invisible sur mobile.",
        solution: "Refonte mobile-first + SEO Local.",
        result: "Top 3 Google sur 'Transport Haute-Loire'."
      },
      faqs: [
        { q: "Mon site sera-t-il modifiable ?", a: "Oui, nous mettons en place une interface d'administration simple pour que vous soyez autonome sur vos textes et images." },
        { q: "Le site est-il optimisé pour mobile ?", a: "C'est notre priorité absolue. 100% de nos sites sont responsive." }
      ]
    },
    {
      id: "photo",
      title: "Photographie professionnelle",
      icon: Camera,
      heroImage: "https://picsum.photos/seed/pix-photo-hero/1200/600",
      problem: "Vos visuels amateurs dégradent votre crédibilité. Vos produits ou vos équipes ne sont pas mis en valeur, ce qui freine la décision d'achat.",
      approach: "Mise en lumière de votre savoir-faire. Nous réalisons des reportages immersifs et des packshots produits de haute qualité pour humaniser et valoriser votre image.",
      deliverables: [
        { title: "Portrait Corporate", desc: "Valorisation de vos équipes." },
        { title: "Reportage Métier", desc: "Immersion dans vos ateliers/locaux." },
        { title: "Packshot Produit", desc: "Visuels catalogues haute définition." },
        { title: "Post-Production", desc: "Retouche premium et étalonnage." }
      ],
      caseStudy: {
        title: "BioVerne",
        problem: "Catalogues produits ternes, manque de désirabilité.",
        solution: "Shooting packshot + mise en scène culinaire.",
        result: "Approbation immédiate des distributeurs régionaux."
      },
      faqs: [
        { q: "Où se déroulent les séances ?", a: "Principalement dans vos locaux pour plus d'authenticité et de proximité." },
        { q: "Retouchez-vous les photos ?", a: "Oui, chaque image est traitée avec soin pour garantir un rendu professionnel et cohérent." }
      ]
    }
  ];

  return (
    <div className="py-20 px-6 lg:px-12 bg-[#05070B]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="Expertises & Solutions." 
          subtitle="Chaque service est conçu pour répondre aux enjeux concrets des PME en Haute-Loire : structurer l'image, renforcer la crédibilité et générer des résultats mesurables."
          centered
        />

        <div className="space-y-40">
          {services.map((service, index) => (
            <section key={service.id} className="relative">
              {/* Service Hero */}
              <div className="mb-20">
                <div className="relative aspect-[21/9] w-full luminous-frame overflow-hidden">
                  <Image 
                    src={service.heroImage} 
                    alt={service.title} 
                    fill 
                    className="object-cover opacity-60 transition-transform duration-700 hover:scale-105"
                    data-ai-hint="creative studio"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12">
                    <div className="p-3 bg-[#C6FF00] text-[#05070B] rounded-xl inline-block mb-4">
                      <service.icon size={32} />
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-white tracking-tight">
                      {service.title}
                    </h2>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                {/* Left Column: Context & Approach */}
                <div className="lg:col-span-7 space-y-12">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-headline font-bold text-[#C6FF00] uppercase tracking-widest text-sm">Le Diagnostic</h3>
                    <p className="text-xl text-[#A8B3C7] leading-relaxed font-medium">
                      {service.problem}
                    </p>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-2xl font-headline font-bold text-[#C6FF00] uppercase tracking-widest text-sm">Notre Réponse</h3>
                    <p className="text-xl text-white leading-relaxed font-medium">
                      {service.approach}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                    {service.deliverables.map((item, i) => (
                      <div key={i} className="surface-card p-6 flex flex-col gap-3 group">
                        <div className="text-[#C6FF00] font-bold text-lg flex items-center gap-2">
                          <CheckCircle2 size={18} />
                          {item.title}
                        </div>
                        <p className="text-[#A8B3C7] text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Case Study & FAQ */}
                <div className="lg:col-span-5 space-y-12">
                  {/* Mini Case Study Card */}
                  <div className="surface-card p-8 bg-gradient-to-br from-[#0E1422] to-[#0A0F1F] border-[#C6FF00]/20">
                    <div className="flex items-center gap-2 mb-6 text-[#C6FF00] font-bold text-xs uppercase tracking-widest">
                      <Target size={16} />
                      <span>Étude de cas : {service.caseStudy.title}</span>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <p className="text-white/40 text-xs font-bold uppercase mb-1">Défi</p>
                        <p className="text-white font-medium">{service.caseStudy.problem}</p>
                      </div>
                      <div>
                        <p className="text-white/40 text-xs font-bold uppercase mb-1">Action</p>
                        <p className="text-white font-medium">{service.caseStudy.solution}</p>
                      </div>
                      <div className="pt-4 border-t border-white/5">
                        <p className="text-[#C6FF00] font-headline font-bold text-xl">{service.caseStudy.result}</p>
                        <p className="text-white/40 text-xs font-bold uppercase">Résultat mesuré</p>
                      </div>
                    </div>
                  </div>

                  {/* FAQ Block */}
                  <div className="surface-card p-8">
                    <h4 className="text-xl font-headline font-bold text-white mb-6">Questions clés</h4>
                    <Accordion type="single" collapsible className="w-full">
                      {service.faqs.map((faq, i) => (
                        <AccordionItem key={i} value={`item-${i}`} className="border-white/5">
                          <AccordionTrigger className="text-left text-white hover:text-[#C6FF00] py-4">
                            {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-[#A8B3C7] leading-relaxed">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>

                  <Button className="w-full bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-xl py-8 text-xl font-bold h-auto shadow-[0_10px_30px_rgba(198,255,0,0.2)]" asChild>
                    <Link href="/contact" className="flex items-center justify-center gap-2">
                      Lancer mon projet <ArrowRight size={20} />
                    </Link>
                  </Button>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Final CTA */}
        <div className="mt-40 p-16 surface-card bg-gradient-to-r from-[#0E1422] to-[#0A0F1F] text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C6FF00] to-transparent opacity-50" />
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-8">Votre projet mérite une structure solide.</h2>
          <p className="text-xl text-[#A8B3C7] mb-12 max-w-2xl mx-auto font-medium">
            Ne laissez pas une image floue freiner votre croissance. Parlons de vos objectifs et construisons votre système visuel.
          </p>
          <Button size="lg" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-2xl px-12 py-8 text-2xl font-bold h-auto shadow-2xl transition-all hover:scale-105" asChild>
            <Link href="/contact">Démarrer la discussion</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
