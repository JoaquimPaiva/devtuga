import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import Section from "@/components/Section";
import NotFound from "./NotFound";

const ease = [0.16, 1, 0.3, 1] as const;

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <NotFound />;

  const currentIndex = projects.indexOf(project);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen bg-background">
      {/* Back nav */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl"
        style={{ backgroundColor: "hsl(228 20% 6% / 0.85)" }}
      >
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link
            to="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>
          <span className="text-xs font-mono text-muted-foreground/40">
            {String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </motion.div>

      {/* Hero */}
      <Section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-mono text-accent/80 bg-accent/10 px-3 py-1 rounded-full">
              {project.metric}
            </span>
            <span className="text-xs font-mono text-muted-foreground/50">{project.year}</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-medium leading-[0.95] tracking-[-0.04em] text-foreground mb-6">
            {project.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {project.longDescription}
          </p>
        </motion.div>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-2 mt-8"
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono text-muted-foreground/60 px-3 py-1.5 rounded-md bg-secondary/50 border border-border/30"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </Section>

      {/* Challenge & Solution */}
      <Section className="py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-4 block">
              Desafio
            </span>
            <p className="text-muted-foreground leading-[1.75]">{project.challenge}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-4 block">
              Solução
            </span>
            <p className="text-muted-foreground leading-[1.75]">{project.solution}</p>
          </motion.div>
        </div>
      </Section>

      {/* Results */}
      <Section className="py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-8 block">
            Resultados
          </span>
          <div className="grid sm:grid-cols-2 gap-px bg-border/40 rounded-2xl overflow-hidden border-glow">
            {project.results.map((result, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
                className="bg-card p-6 md:p-8 flex items-start gap-3"
              >
                <span className="text-accent mt-1 text-xs font-mono">✓</span>
                <span className="text-foreground text-[15px] leading-relaxed">{result}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Stack */}
      <Section className="py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-8 block">
            Stack Técnica
          </span>
          <div className="grid sm:grid-cols-3 gap-8">
            {project.stack.map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease }}
              >
                <h4 className="text-xs font-mono text-muted-foreground/50 uppercase tracking-wider mb-4">
                  {group.category}
                </h4>
                <div className="space-y-2">
                  {group.tools.map((tool) => (
                    <div
                      key={tool}
                      className="text-[15px] text-foreground py-2 border-b border-border/20"
                    >
                      {tool}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Next project */}
      <Section className="py-16 md:py-24 border-t border-border/30">
        <Link to={`/projeto/${nextProject.slug}`} className="group block">
          <motion.div
            whileHover={{ x: 8 }}
            transition={{ duration: 0.4, ease }}
            className="flex items-center justify-between"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground/50 mb-3 block">
                Próximo Projecto
              </span>
              <h3 className="text-2xl md:text-4xl font-medium text-foreground group-hover:text-accent transition-colors duration-300">
                {nextProject.title}
              </h3>
            </div>
            <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
          </motion.div>
        </Link>
      </Section>
    </div>
  );
};

export default ProjectDetail;
