"use client";

import { useState, useEffect } from 'react';
import { PROJECTS } from '@/lib/data';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Carousel3D() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 10000); // 10s auto rotation
    return () => clearInterval(interval);
  }, [isHovered]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % PROJECTS.length);

  return (
    <div className="relative w-full max-w-7xl mx-auto py-10 px-4">
      <div 
        className="relative h-[500px] md:h-[650px] w-full flex items-center justify-center perspective-[1600px] overflow-visible"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Luminous Base Glow - Halo circulaire sous le carousel */}
        <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[80%] h-16 carousel-base-glow blur-3xl rounded-[100%] z-0 pointer-events-none opacity-60" />

        <div className="relative w-full h-full flex items-center justify-center">
          {PROJECTS.map((project, index) => {
            const diff = index - activeIndex;
            const isActive = index === activeIndex;
            const isVisible = Math.abs(diff) <= 2;

            if (!isVisible) return null;

            return (
              <div
                key={project.id}
                className={cn(
                  "absolute w-[340px] md:w-[600px] aspect-[16/10] rounded-2xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer group",
                  isActive 
                    ? "z-40 opacity-100 border border-[#C6FF00]/40 shadow-[0_0_50px_rgba(198,255,0,0.25)]" 
                    : "z-20 opacity-60 grayscale-[0.2] blur-[1px]"
                )}
                style={{
                  transform: `translateX(${diff * 55}%) rotateY(${diff * -32}deg) scale(${isActive ? 1 : 0.8})`,
                  zIndex: 40 - Math.abs(diff),
                }}
                onClick={() => setActiveIndex(index)}
              >
                <Image 
                  src={project.imageUrl} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/20 to-transparent flex flex-col justify-end p-10 transition-opacity duration-500",
                  isActive ? "opacity-100" : "opacity-0"
                )}>
                  <div className="mb-4">
                    <span className="text-[#C6FF00] text-sm font-bold uppercase tracking-[0.2em]">{project.category}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-headline font-bold text-white mb-3 tracking-tight">{project.title}</h3>
                  <p className="text-white/70 text-base md:text-lg line-clamp-2 max-w-md font-medium">{project.result}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center gap-12 mt-16">
        <button onClick={handlePrev} className="p-4 border border-white/10 rounded-full hover:border-[#C6FF00]/50 hover:text-[#C6FF00] transition-all hover:scale-110 text-white/40 active:scale-95">
          <ChevronLeft size={28} />
        </button>
        <button onClick={handleNext} className="p-4 border border-white/10 rounded-full hover:border-[#C6FF00]/50 hover:text-[#C6FF00] transition-all hover:scale-110 text-white/40 active:scale-95">
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
}
