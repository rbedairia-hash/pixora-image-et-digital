import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeader({ title, subtitle, className, centered = false }: SectionHeaderProps) {
  return (
    <div className={cn("mb-16 md:mb-20", centered && "text-center mx-auto max-w-3xl", className)}>
      <h2 className="text-4xl md:text-5xl lg:text-7xl font-headline font-bold text-white mb-8 leading-[1.1] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-[#A8B3C7] leading-relaxed font-medium">
          {subtitle}
        </p>
      )}
      <div className={cn("h-1.5 w-24 bg-[#C6FF00] mt-10 rounded-full shadow-[0_0_10px_rgba(198,255,0,0.5)]", centered && "mx-auto")} />
    </div>
  );
}
