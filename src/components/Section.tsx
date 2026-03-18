import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const Section = ({ children, className, id }: SectionProps) => (
  <section id={id} className={cn("px-6 py-24 md:py-40 max-w-6xl mx-auto", className)}>
    {children}
  </section>
);

export default Section;
