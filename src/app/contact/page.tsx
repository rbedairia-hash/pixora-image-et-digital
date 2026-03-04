"use client";

import { useState } from 'react';
import { SectionHeader } from '@/components/ui/section-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle2, MapPin, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ContactPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    sector: '',
    city: '',
    projectType: '',
    deadline: '',
    message: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <div className="py-32 px-6 text-center animate-reveal">
        <div className="max-w-2xl mx-auto surface-card p-12">
          <CheckCircle2 className="mx-auto text-[#C6FF00] mb-8" size={64} />
          <h1 className="text-4xl font-headline font-bold text-white mb-6">Merci pour votre confiance.</h1>
          <p className="text-[#A8B3C7] mb-8 leading-relaxed">
            Votre demande a été bien reçue. Nous étudions votre projet avec attention et nous vous recontacterons sous 48h maximum.
          </p>
          <Button variant="outline" className="border-[#C6FF00] text-[#C6FF00] hover:bg-[#C6FF00]/10" onClick={() => window.location.href = '/'}>
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-5">
          <SectionHeader 
            title="Parlons de votre projet." 
            subtitle="Chaque demande est étudiée avec attention. Nous vous recontactons rapidement pour un diagnostic personnalisé."
          />
          
          <div className="space-y-10 mt-12">
            <div className="flex gap-6 items-start">
              <div className="p-3 bg-[#C6FF00]/10 rounded-lg shrink-0">
                <MapPin className="text-[#C6FF00]" size={24} />
              </div>
              <div>
                <h4 className="text-white font-headline font-bold mb-1">Zone d'intervention</h4>
                <p className="text-[#A8B3C7]">Haute-Loire (43) & Auvergne</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="p-3 bg-[#C6FF00]/10 rounded-lg shrink-0">
                <Mail className="text-[#C6FF00]" size={24} />
              </div>
              <div>
                <h4 className="text-white font-headline font-bold mb-1">Email direct</h4>
                <p className="text-[#A8B3C7]">contact@pixora.fr</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="surface-card p-8 lg:p-12 bg-[#0A0F1F]">
            {/* Progress Bar */}
            <div className="flex gap-2 mb-12">
              {[1, 2, 3, 4].map(s => (
                <div key={s} className={cn(
                  "h-1.5 flex-1 rounded-full transition-all duration-500",
                  step >= s ? "bg-[#C6FF00]" : "bg-white/5"
                )} />
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h3 className="text-2xl font-headline font-bold text-white mb-8">Votre Entreprise</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="company">Nom de l'entreprise</Label>
                      <Input id="company" className="bg-[#05070B] border-white/10 text-white" required value={formData.company} onChange={(e) => updateField('company', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">Ville (Haute-Loire)</Label>
                      <Input id="city" className="bg-[#05070B] border-white/10 text-white" required value={formData.city} onChange={(e) => updateField('city', e.target.value)} />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h3 className="text-2xl font-headline font-bold text-white mb-8">Quel est votre projet ?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['Identité visuelle', 'Site Internet', 'Photographie', 'Accompagnement Complet'].map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => updateField('projectType', type)}
                        className={cn(
                          "p-6 text-left rounded-xl border transition-all",
                          formData.projectType === type ? "bg-[#C6FF00] border-[#C6FF00] text-[#05070B] font-bold" : "border-white/10 text-white hover:border-[#C6FF00]/50"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h3 className="text-2xl font-headline font-bold text-white mb-8">Délai souhaité</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {['Urgent', '1-2 mois', '3+ mois'].map(d => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => updateField('deadline', d)}
                        className={cn(
                          "p-6 text-center rounded-xl border transition-all",
                          formData.deadline === d ? "bg-[#C6FF00] border-[#C6FF00] text-[#05070B] font-bold" : "border-white/10 text-white hover:border-[#C6FF00]/50"
                        )}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h3 className="text-2xl font-headline font-bold text-white mb-8">Dites-nous en plus</h3>
                  <div className="space-y-4">
                    <Label htmlFor="message">Description de votre besoin</Label>
                    <Textarea 
                      id="message" 
                      className="bg-[#05070B] border-white/10 text-white min-h-[200px]" 
                      placeholder="Décrivez brièvement vos enjeux..."
                      required
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-8">
                {step > 1 ? (
                  <Button type="button" variant="ghost" className="text-white hover:text-[#C6FF00] flex items-center gap-2" onClick={prevStep}>
                    <ArrowLeft size={18} /> Précédent
                  </Button>
                ) : <div />}
                
                {step < 4 ? (
                  <Button type="button" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-xl px-8 flex items-center gap-2" onClick={nextStep}>
                    Continuer <ArrowRight size={18} />
                  </Button>
                ) : (
                  <Button type="submit" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-xl px-12 font-bold">
                    Envoyer ma demande
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
