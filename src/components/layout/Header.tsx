"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/services', label: 'Services' },
  { href: '/realisations', label: 'Réalisations' },
  { href: '/studio', label: 'Studio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12 py-4",
        isScrolled ? "bg-[#05070B]/80 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-[#C6FF00] rounded-sm flex items-center justify-center font-headline font-bold text-[#05070B] text-lg">P</div>
          <span className="font-headline font-bold text-xl tracking-tight text-white uppercase">Pixora</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-[#C6FF00]",
                pathname === link.href ? "text-[#C6FF00]" : "text-[#A8B3C7]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="outline" className="border-[#C6FF00] text-[#C6FF00] hover:bg-[#C6FF00]/10 rounded-xl" asChild>
            <Link href="/contact">Démarrer mon projet</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button 
          className="md:hidden text-white" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[64px] bg-[#05070B] z-40 p-6 flex flex-col gap-6 animate-in slide-in-from-right duration-300">
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-2xl font-headline font-semibold",
                pathname === link.href ? "text-[#C6FF00]" : "text-white"
              )}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button className="bg-[#C6FF00] text-[#05070B] hover:bg-[#C6FF00]/90 w-full py-6 text-lg mt-4" asChild>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Démarrer mon projet</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
