import { motion } from "framer-motion";
import Section from "./Section";

const expertise = [
  "Arquitectura de Sistemas",
  "Frontend de Alta Performance",
  "APIs & Microserviços",
  "DevOps & CI/CD",
  "Design Systems",
  "Mentoria Técnica",
];

const AboutSection = () => {
  return (
    <Section id="sobre" className="py-24 md:py-32">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4 block">
            Abordagem
          </span>
          <h2 className="text-3xl md:text-4xl font-medium text-foreground mb-6 leading-tight">
            Menos código,{" "}
            <span className="text-muted">mais impacto.</span>
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Cada linha de código é uma decisão. Priorizo soluções que reduzem complexidade, 
              não que a adicionam. O melhor código é aquele que nunca precisou ser escrito.
            </p>
            <p>
              Trabalho com equipas que valorizam qualidade sobre velocidade aparente, 
              e que entendem que investir em fundações sólidas é o caminho mais rápido 
              para resultados duradouros.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4 block">
            Especialidades
          </span>
          <div className="space-y-3">
            {expertise.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 py-2 border-b border-border/30"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-foreground font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default AboutSection;
