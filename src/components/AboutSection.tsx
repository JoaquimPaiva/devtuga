import { motion } from "framer-motion";
import Section from "./Section";

const expertise = [
  { title: "Arquitectura de Sistemas", desc: "Desenho de sistemas distribuídos e escaláveis" },
  { title: "Frontend Engineering", desc: "React, TypeScript, performance e acessibilidade" },
  { title: "APIs & Backend", desc: "REST, GraphQL, microserviços, event-driven" },
  { title: "DevOps & Cloud", desc: "CI/CD, IaC, AWS, containerização" },
  { title: "Design Systems", desc: "Bibliotecas de componentes e tokens de design" },
  { title: "Tech Leadership", desc: "Mentoria, code reviews, decisões técnicas" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const AboutSection = () => {
  return (
    <Section id="sobre" className="py-24 md:py-40">
      <div className="grid md:grid-cols-5 gap-16 md:gap-20">
        {/* Left - Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="md:col-span-2"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-4 block">
            Filosofia
          </span>
          <h2 className="text-3xl md:text-4xl font-medium text-foreground mb-6 leading-[1.1] tracking-[-0.03em]">
            Menos código,
            <br />
            <span className="font-serif italic text-muted-foreground">mais impacto.</span>
          </h2>
          <div className="space-y-4 text-[15px] text-muted-foreground leading-[1.75]">
            <p>
              Cada linha de código é uma decisão. Priorizo soluções que reduzem complexidade,
              não que a adicionam.
            </p>
            <p>
              O melhor código é aquele que nunca precisou ser escrito. A melhor arquitectura
              é aquela que ninguém nota — porque simplesmente funciona.
            </p>
          </div>

          {/* Quote */}
          <div className="mt-10 pt-8 border-t border-border/30">
            <blockquote className="text-lg font-serif italic text-muted-foreground/80 leading-relaxed">
              "Simplicidade é a sofisticação suprema."
            </blockquote>
            <cite className="text-xs font-mono text-muted-foreground/50 mt-2 block not-italic">
              — Leonardo da Vinci
            </cite>
          </div>
        </motion.div>

        {/* Right - Skills */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="md:col-span-3"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-4 block">
            Especialidades
          </span>
          <div className="space-y-0">
            {expertise.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.07, ease }}
                className="group py-5 border-b border-border/30 flex items-start justify-between gap-4 cursor-default"
              >
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-1 h-1 rounded-full bg-accent group-hover:w-3 transition-all duration-500" />
                    <span className="text-[15px] font-medium text-foreground group-hover:text-accent transition-colors duration-300">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground/60 ml-4 font-mono">
                    {item.desc}
                  </p>
                </div>
                <span className="text-xs font-mono text-muted-foreground/30 shrink-0 mt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default AboutSection;
