import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className
}: {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="text-sm font-medium font-['Archivo',sans-serif] uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</p>
      <h1 className="section-title font-['Archivo',sans-serif] mt-4">{title}</h1>
      <p className="section-copy" >{description}</p>
    </div>
  );
}
