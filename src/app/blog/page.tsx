import { SectionHeader } from '@/components/ui/section-header';
import { BLOG_POSTS } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const metadata = {
  title: 'Blog & Analyses — Pixora',
  description: 'Conseils pratiques sur la performance digitale, le SEO local et l\'image de marque pour les PME.',
};

export function AdviceCallout() {
  return (
    <div className="bg-[#C6FF00] p-8 rounded-2xl mb-16 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
      <div className="bg-[#05070B] text-[#C6FF00] w-16 h-16 rounded-full flex items-center justify-center shrink-0 font-bold text-2xl">!</div>
      <div className="text-[#05070B]">
        <h3 className="text-xl font-headline font-bold mb-2 uppercase">Conseil pratique du mois</h3>
        <p className="text-[#05070B]/80 font-medium">
          "En Haute-Loire, la recherche locale sur mobile a augmenté de 40% cette année. Si votre site n'est pas responsive, vous perdez mécaniquement 1 prospect sur 2 avant même qu'il ne vous appelle."
        </p>
      </div>
    </div>
  );
}

export default function BlogPage() {
  return (
    <div className="py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="Conseils & analyses" 
          subtitle="Des articles concrets pour comprendre les enjeux de votre image de marque et de votre visibilité digitale."
        />

        <AdviceCallout />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map(post => (
            <Link key={post.id} href={`/blog/${post.id}`} className="group surface-card border-none hover:bg-white/5 transition-all">
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl">
                <Image 
                  src={post.imageUrl} 
                  alt={post.title} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute top-4 left-4 bg-[#C6FF00] text-[#05070B] border-none font-bold">
                  {post.tag}
                </Badge>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-4 uppercase tracking-widest font-bold">
                  <Clock size={14} /> {post.readTime} de lecture
                </div>
                <h3 className="text-xl font-headline font-bold text-white mb-4 group-hover:text-[#C6FF00] transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-[#A8B3C7] text-sm line-clamp-3 mb-6">
                  {post.excerpt}
                </p>
                <span className="text-[#C6FF00] text-sm font-bold flex items-center gap-2">
                  Lire l'article <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
