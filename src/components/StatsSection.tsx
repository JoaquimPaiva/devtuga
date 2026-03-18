import { motion } from "framer-motion";
import Section from "./Section";

const stats = [
  { value: "99.9%", label: "Uptime", detail: "Sistemas em produção" },
  { value: "100", label: "Lighthouse", detail: "Performance score" },
  { value: "0ms", label: "CLS", detail: "Layout shift" },
  { value: "+50", label: "Projectos", detail: "Entregues com sucesso" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const StatsSection = () => {
  return (
    <Section className="py-16 md:py-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/40 rounded-2xl overflow-hidden border-glow">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease }}
            className="bg-card p-6 md:p-8 group"
          >
            <div className="text-3xl md:text-4xl font-medium text-foreground mb-1 tracking-[-0.03em]">
              {stat.value}
            </div>
            <div className="text-sm font-medium text-muted-foreground mb-1">
              {stat.label}
            </div>
            <div className="text-xs text-muted-foreground/60 font-mono">
              {stat.detail}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default StatsSection;
