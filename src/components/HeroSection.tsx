import { motion } from "framer-motion";
import Section from "./Section";
import SeniorButton from "./SeniorButton";
import { useNavigate } from "react-router-dom";

const ease = [0.16, 1, 0.3, 1] as const;

const HeroSection = () => {
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative noise-overlay overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(ellipse, hsl(195 70% 52% / 0.06) 0%, transparent 70%)",
        }}
      />

      <Section className="relative z-10 min-h-screen flex flex-col justify-center pt-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Disponível para Projetos — 2025
            </span>
          </motion.div>

          <div className="overflow-hidden mb-3">
            <motion.h1
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium leading-[0.92] tracking-[-0.04em] text-foreground"
            >
              Construindo sistemas
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-10">
            <motion.h1
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.35, ease }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium leading-[0.92] tracking-[-0.04em]"
            >
              <span className="text-gradient">que escalam em </span>
              <span className="font-serif italic text-muted-foreground">silêncio.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="text-base md:text-[17px] text-muted-foreground max-w-lg mb-10 leading-[1.7]"
          >
            Engenharia de software focada em performance, acessibilidade
            e longevidade de código. Mais de uma década construindo para a web.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="flex flex-wrap gap-4 items-center"
          >
            <SeniorButton onClick={() => scrollTo("projetos")}>Ver Projetos</SeniorButton>
            <SeniorButton variant="ghost" onClick={() => scrollTo("sobre")}>
              Sobre a abordagem →
            </SeniorButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-12 left-6"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-muted-foreground/60 [writing-mode:vertical-lr]">
                Scroll
              </span>
              <div className="w-px h-8 bg-gradient-to-b from-muted-foreground/40 to-transparent" />
            </motion.div>
          </motion.div>
        </motion.div>
      </Section>
    </div>
  );
};

export default HeroSection;
