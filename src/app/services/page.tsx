import { SectionHeader } from '@/components/home/SectionHeader';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Link from 'next/link';

export const metadata = {
  title: 'Nos Services — Pixora',
  description: 'Identité visuelle, Sites Web et Photographie pro. Des services conçus pour les PME en Haute-Loire.',
};

export default function ServicesPage() {
  const services = [
    {
      id: "branding",
      title: "Identité visuelle stratégique",
      problem: "Votre image ne reflète plus la qualité de vos services.",
      approach: "Nous créons un système graphique cohérent qui rassure et convertit.",
      deliverables: ["Logo & Charte graphique", "Typographies & Couleurs", "Supports de communication"],
      caseResult: "Hausse de 40% du panier moyen après repositionnement premium.",
      faqs: [
        { q: "Combien de temps dure un projet d'identité ?", a: "En moyenne 3 à 5 semaines selon la complexité." },
        { q: "Est-ce que j'ai tous les fichiers à la fin ?", a: "Oui, vous recevez un kit complet pour tous les usages." }
      ]
    },
    {
      id: "web",
      title: "Sites web performants",
      problem: "Votre site actuel est invisible ou obsolète.",
      approach: "Conception centrée utilisateur (UX) et optimisation pour le référencement local.",
      deliverables: ["Site vitrine ou e-commerce", "Hébergement & Maintenance", "Optimisation SEO"],
      caseResult: "Top 3 Google sur les mots-clés stratégiques en 6 mois.",
      faqs: [
        { q: "Mon site sera-t-il modifiable ?", a: "Oui, nous utilisons des solutions simples pour que vous soyez autonome." },
        { q: "Le site est-il optimisé pour mobile ?", a: "C'est notre priorité absolue. 100% de nos sites sont responsive." }
      ]
    },
    {
      id: "photo",
      title: "Photographie professionnelle",
      problem: "Vos visuels amateurs dégradent votre crédibilité.",
      approach: "Mise en lumière de vos locaux, vos produits et votre savoir-faire humain.",
      deliverables: ["Shooting Corporate", "Packshot produit", "Reportage métier"],
      caseResult: "Amélioration du taux de clic publicitaire de 25%.",
      faqs: [
        { q: "Où se déroulent les séances ?", a: "Principalement dans vos locaux pour plus d'authenticité." },
        { q: "Retouchez-vous les photos ?", a: "Oui, chaque image est traitée pour un rendu premium constant." }
      ]
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader 
          title="Nos services" 
          subtitle="Chaque service est conçu pour répondre aux enjeux concrets des PME en Haute-Loire : crédibilité, visibilité utile et résultats mesurables."
        />

        <div className="space-y-32">
          {services.map((service, index) => (
            <div key={service.id} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="inline-block px-4 py-1 rounded-full bg-[#C6FF00]/10 text-[#C6FF00] text-sm font-bold mb-6">
                  Expertise {index + 1}
                </div>
                <h2 className="text-4xl font-headline font-bold text-white mb-8">{service.title}</h2>
                
                <div className="space-y-8 mb-12">
                  <div>
                    <h4 className="text-[#C6FF00] text-sm font-bold uppercase mb-2">Problématique</h4>
                    <p className="text-[#A8B3C7]">{service.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-[#C6FF00] text-sm font-bold uppercase mb-2">Approche Pixora</h4>
                    <p className="text-[#A8B3C7]">{service.approach}</p>
                  </div>
                  <div>
                    <h4 className="text-[#C6FF00] text-sm font-bold uppercase mb-2">Livrables clés</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/70">
                      {service.deliverables.map(d => <li key={d} className="flex items-center gap-2">✓ {d}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#C6FF00]/5 border-l-4 border-[#C6FF00] p-6 rounded-r-xl mb-8">
                  <p className="italic text-white">" {service.caseResult} "</p>
                </div>

                <Button className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-xl px-8" asChild>
                  <Link href="/contact">Parler de mon projet</Link>
                </Button>
              </div>

              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="surface-card p-8 lg:p-12">
                  <h3 className="text-2xl font-headline font-bold text-white mb-8">Questions fréquentes</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {service.faqs.map((faq, i) => (
                      <AccordionItem key={i} value={`item-${i}`} className="border-white/5">
                        <AccordionTrigger className="text-left text-white hover:text-[#C6FF00]">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-[#A8B3C7]">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
