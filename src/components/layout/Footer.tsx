import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#05070B] border-t border-white/5 py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#C6FF00] rounded-sm flex items-center justify-center font-headline font-bold text-[#05070B] text-lg">P</div>
              <span className="font-headline font-bold text-xl tracking-tight text-white uppercase">Pixora</span>
            </Link>
            <p className="text-[#A8B3C7] max-w-sm mb-6">
              Studio digital premium spécialisé dans l'accompagnement des PME en Haute-Loire. Nous structurons votre image pour transformer votre présence digitale en levier de croissance.
            </p>
            <div className="flex gap-4">
              {/* Social icons would go here */}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-headline font-semibold mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-[#A8B3C7] hover:text-[#C6FF00] transition-colors">Services</Link></li>
              <li><Link href="/realisations" className="text-[#A8B3C7] hover:text-[#C6FF00] transition-colors">Réalisations</Link></li>
              <li><Link href="/studio" className="text-[#A8B3C7] hover:text-[#C6FF00] transition-colors">Le Studio</Link></li>
              <li><Link href="/blog" className="text-[#A8B3C7] hover:text-[#C6FF00] transition-colors">Blog & Analyses</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-headline font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-[#A8B3C7]">
              <li>Haute-Loire (43)</li>
              <li>Auvergne-Rhône-Alpes</li>
              <li><a href="mailto:contact@pixora.fr" className="hover:text-[#C6FF00] transition-colors">contact@pixora.fr</a></li>
              <li className="pt-4">
                <Link href="/contact" className="text-[#C6FF00] font-medium flex items-center gap-2 group">
                  Démarrer un projet
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} PIXORA — Studio image & digital. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</Link>
            <Link href="/confidentialite" className="hover:text-white transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
