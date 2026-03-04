import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeader({ title, subtitle, className, centered = false }: SectionHeaderProps) {
  return (
    <div className={cn("mb-12 md:mb-16", centered && "text-center mx-auto max-w-2xl", className)}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-bold text-white mb-6 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-[#A8B3C7] leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={cn("h-1 w-20 bg-[#C6FF00] mt-8 rounded-full", centered && "mx-auto")} />
    </div>
  );
}
