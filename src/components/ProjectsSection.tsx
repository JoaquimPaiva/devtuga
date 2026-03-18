import { motion } from "framer-motion";
import Section from "./Section";

const projects = [
  {
    title: "Plataforma SaaS de Analytics",
    description: "Dashboard em tempo real processando +2M de eventos/dia com latência < 50ms.",
    tags: ["React", "TypeScript", "PostgreSQL", "Redis"],
    year: "2024",
  },
  {
    title: "Sistema de Pagamentos",
    description: "Infraestrutura de pagamentos com 99.99% de disponibilidade e conformidade PCI-DSS.",
    tags: ["Node.js", "Stripe", "AWS", "Terraform"],
    year: "2024",
  },
  {
    title: "E-commerce de Alta Performance",
    description: "Loja com score Lighthouse 100/100 e conversão 3.2x acima da média do setor.",
    tags: ["Next.js", "Edge Functions", "Headless CMS"],
    year: "2023",
  },
];

const ProjectsSection = () => {
  return (
    <Section id="projetos">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4 block">
          Trabalho Selecionado
        </span>
        <h2 className="text-3xl md:text-5xl font-medium text-foreground mb-16 leading-tight">
          Projetos que <span className="text-muted">falam por si.</span>
        </h2>
      </motion.div>

      <div className="space-y-1">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              whileHover={{ x: 8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="group border-t border-border/50 py-8 md:py-10 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-baseline gap-4 mb-2">
                    <h3 className="text-xl md:text-2xl font-medium text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground">{project.year}</span>
                  </div>
                  <p className="text-muted-foreground text-sm md:text-base max-w-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap md:justify-end">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-secondary text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
        <div className="border-t border-border/50" />
      </div>
    </Section>
  );
};

export default ProjectsSection;
