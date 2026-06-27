import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  center = false,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        center && "text-center",
        light ? "text-skillet-cream" : "text-skillet-ink",
        className
      )}
    >
      {label && (
        <p
          className={cn(
            "text-[0.65rem] tracking-[0.2em] font-sans font-medium uppercase",
            light ? "text-skillet-gold" : "text-skillet-burgundy"
          )}
        >
          {label}
        </p>
      )}
      <h2
        className={cn(
          "font-heading font-light leading-tight",
          "text-3xl md:text-4xl lg:text-5xl"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "font-sans text-sm md:text-base leading-relaxed max-w-xl",
            light ? "text-skillet-cream/70" : "text-skillet-ink/60",
            center && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "w-12 h-px mt-4",
          center && "mx-auto",
          light ? "bg-skillet-gold" : "bg-skillet-burgundy"
        )}
      />
    </div>
  );
}
