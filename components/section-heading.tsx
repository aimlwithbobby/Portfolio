import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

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
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className={cn("max-w-3xl", className)}>
      <p className="text-sm font-medium font-['Archivo',sans-serif] uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</p>
      <h1 className="section-title font-['Archivo',sans-serif] mt-4">{title}</h1>
      <p className="section-copy" >{description}</p>
    </motion.div>
  );
}
