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
    }, 12000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % PROJECTS.length);

  return (
    <div className="relative w-full max-w-6xl mx-auto py-20 px-4">
      <div 
        className="relative h-[450px] md:h-[550px] w-full flex items-center justify-center perspective-[1600px] overflow-visible"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {PROJECTS.map((project, index) => {
          const diff = index - activeIndex;
          const isActive = index === activeIndex;
          const isVisible = Math.abs(diff) <= 2;

          if (!isVisible) return null;

          return (
            <div
              key={project.id}
              className={cn(
                "absolute w-[320px] md:w-[500px] aspect-[4/3] rounded-2xl overflow-hidden transition-all duration-700 ease-out surface-card cursor-pointer",
                isActive ? "z-30 scale-100 opacity-100 rotate-y-0 translate-x-0 glow-subtle border-[#C6FF00]/40" : 
                "z-20 opacity-60 grayscale-[0.3] scale-80 blur-[1px]"
              )}
              style={{
                transform: `translateX(${diff * 60}%) rotateY(${diff * -30}deg) scale(${1 - Math.abs(diff) * 0.15})`,
                zIndex: 30 - Math.abs(diff),
              }}
              onClick={() => setActiveIndex(index)}
            >
              <Image 
                src={project.imageUrl} 
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className={cn(
                "absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-transparent flex flex-col justify-end p-8 transition-opacity duration-300",
                isActive ? "opacity-100" : "opacity-0"
              )}>
                <span className="text-[#C6FF00] text-sm font-semibold mb-2 uppercase tracking-widest">{project.category}</span>
                <h3 className="text-2xl md:text-3xl font-headline font-bold text-white mb-2">{project.title}</h3>
                <p className="text-white/80 text-sm md:text-base line-clamp-2">{project.result}</p>
              </div>
            </div>
          );
        })}

        {/* Luminous Base */}
        <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[60%] h-4 bg-[#C6FF00]/10 blur-2xl rounded-[100%] z-0" />
      </div>

      <div className="flex justify-center gap-8 mt-12">
        <button onClick={handlePrev} className="p-3 border border-white/10 rounded-full hover:border-[#C6FF00]/50 hover:text-[#C6FF00] transition-colors text-white/40">
          <ChevronLeft size={24} />
        </button>
        <button onClick={handleNext} className="p-3 border border-white/10 rounded-full hover:border-[#C6FF00]/50 hover:text-[#C6FF00] transition-colors text-white/40">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
