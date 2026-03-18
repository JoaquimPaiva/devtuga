import { motion } from "framer-motion";
import Section from "./Section";

const stats = [
  { value: "99.9%", label: "Uptime" },
  { value: "100", label: "Lighthouse Score" },
  { value: "0ms", label: "Layout Shift" },
  { value: "+50", label: "Projetos Entregues" },
];

const StatsSection = () => {
  return (
    <Section className="py-16 md:py-24">
      <div className="border-t border-b border-border/50 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center md:text-left"
            >
              <div className="text-3xl md:text-4xl font-medium text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default StatsSection;
