import { motion } from "framer-motion";
import Section from "./Section";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Plataforma SaaS de Analytics",
    description: "Dashboard em tempo real processando +2M de eventos/dia com latência inferior a 50ms. Arquitectura event-driven com filas distribuídas.",
    tags: ["React", "TypeScript", "PostgreSQL", "Redis"],
    year: "2024",
    metric: "2M eventos/dia",
  },
  {
    title: "Sistema de Pagamentos",
    description: "Infraestrutura de pagamentos com 99.99% de disponibilidade e conformidade PCI-DSS completa. Zero downtime deployments.",
    tags: ["Node.js", "Stripe", "AWS", "Terraform"],
    year: "2024",
    metric: "99.99% uptime",
  },
  {
    title: "E-commerce de Alta Performance",
    description: "Loja com score Lighthouse 100/100 e conversão 3.2x acima da média do setor. Server-side rendering com edge caching.",
    tags: ["Next.js", "Edge Functions", "Headless CMS"],
    year: "2023",
    metric: "3.2x conversão",
  },
  {
    title: "Design System Enterprise",
    description: "Sistema de componentes utilizado por 12 equipas, com documentação viva, testes visuais automatizados e versionamento semântico.",
    tags: ["React", "Storybook", "Figma API", "CI/CD"],
    year: "2023",
    metric: "12 equipas",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

const ProjectsSection = () => {
  return (
    <Section id="projetos">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16 md:mb-20"
      >
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-4 block">
            Trabalho Selecionado
          </span>
          <h2 className="text-3xl md:text-5xl font-medium text-foreground leading-[1.05] tracking-[-0.03em]">
            Projetos que falam
            <br />
            <span className="font-serif italic text-muted-foreground">por si.</span>
          </h2>
        </div>
        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
          Uma seleção de projectos que demonstram rigor técnico e atenção ao detalhe.
        </p>
      </motion.div>

      <div className="space-y-0">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease }}
          >
            <motion.a
              href="#"
              whileHover="hover"
              className="group block border-t border-border/50 py-8 md:py-10 cursor-pointer relative"
            >
              {/* Hover background */}
              <motion.div
                variants={{ hover: { opacity: 1 } }}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="absolute inset-0 bg-card/50 -mx-6 px-6 rounded-lg"
              />

              <div className="relative flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                {/* Number */}
                <span className="hidden md:block text-xs font-mono text-muted-foreground/40 w-8">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg md:text-xl font-medium text-foreground group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    <motion.span
                      variants={{ hover: { x: 4, y: -4, opacity: 1 } }}
                      initial={{ opacity: 0.4 }}
                      transition={{ duration: 0.3, ease }}
                    >
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                    </motion.span>
                  </div>
                  <p className="text-sm text-muted-foreground max-w-lg leading-relaxed hidden md:block">
                    {project.description}
                  </p>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-6 md:gap-8 shrink-0">
                  <span className="text-xs font-mono text-accent/80 bg-accent/10 px-3 py-1 rounded-full">
                    {project.metric}
                  </span>
                  <div className="hidden lg:flex gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono text-muted-foreground/60 px-2.5 py-1 rounded-md bg-secondary/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground/40">
                    {project.year}
                  </span>
                </div>
              </div>
            </motion.a>
          </motion.div>
        ))}
        <div className="border-t border-border/50" />
      </div>
    </Section>
  );
};

export default ProjectsSection;
