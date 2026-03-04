"use client";

import { useState } from 'react';
import { PROJECTS } from '@/lib/data';
import { SectionHeader } from '@/components/ui/section-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

export default function RealisationsPage() {
  const [filter, setFilter] = useState('Tous');
  const categories = ['Tous', 'Identité', 'Site web', 'Photo', 'Complet'];

  const filteredProjects = filter === 'Tous' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="Nos réalisations" 
          subtitle="Découvrez comment nous accompagnons les PME locales dans leur transformation digitale."
        />

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "px-6 py-2 rounded-full border transition-all",
                filter === c 
                  ? "bg-[#C6FF00] border-[#C6FF00] text-[#05070B] font-bold" 
                  : "border-white/10 text-white/60 hover:border-white/30"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredProjects.map(project => (
            <div key={project.id} className="group">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-white/5">
                <Image 
                  src={project.imageUrl} 
                  alt={project.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {project.tags.map(t => <Badge key={t} className="bg-[#05070B]/80 text-[#C6FF00] border-[#C6FF00]/30">{t}</Badge>)}
                </div>
              </div>
              
              <div className="surface-card p-8 border-none bg-transparent group-hover:bg-white/5 transition-colors">
                <h3 className="text-3xl font-headline font-bold text-white mb-4">{project.title}</h3>
                <div className="space-y-4 mb-8">
                  <p className="text-[#A8B3C7]"><span className="text-[#C6FF00] font-bold">Problème:</span> {project.problem}</p>
                  <p className="text-[#A8B3C7]"><span className="text-[#C6FF00] font-bold">Solution:</span> {project.solution}</p>
                  <p className="text-white font-medium bg-[#C6FF00]/10 inline-block px-3 py-1 rounded">Résultat: {project.result}</p>
                </div>
                <Link href="/contact" className="inline-flex items-center gap-2 text-[#C6FF00] font-bold hover:underline">
                  Discuter d'un projet similaire <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 surface-card text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C6FF00] to-transparent opacity-50" />
          <h3 className="text-3xl font-headline font-bold text-white mb-6">Votre projet mérite cette qualité.</h3>
          <Button size="lg" className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 rounded-xl px-12" asChild>
            <Link href="/contact">Démarrer mon projet</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
