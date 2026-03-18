import { motion } from "framer-motion";
import Section from "./Section";
import SeniorButton from "./SeniorButton";

const HeroSection = () => {
  return (
    <Section className="min-h-[85vh] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8 block">
          Disponível para Projetos — 2025
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium mb-8 leading-[0.92] text-foreground">
          Construindo sistemas{" "}
          <br className="hidden md:block" />
          <span className="text-muted">que escalam em silêncio.</span>
        </h1>
        <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
          Engenharia de software focada em performance, acessibilidade 
          e longevidade de código. +10 anos de experiência.
        </p>
        <div className="flex gap-4 items-center">
          <SeniorButton>Ver Projetos</SeniorButton>
          <SeniorButton variant="ghost">Sobre a abordagem →</SeniorButton>
        </div>
      </motion.div>
    </Section>
  );
};

export default HeroSection;
