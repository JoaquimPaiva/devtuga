import { motion } from "framer-motion";
import Section from "./Section";
import SeniorButton from "./SeniorButton";

const ease = [0.16, 1, 0.3, 1] as const;

const FooterSection = () => {
  return (
    <>
      {/* CTA */}
      <div className="relative">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at center bottom, hsl(195 70% 52% / 0.04) 0%, transparent 60%)",
          }}
        />
        <Section id="contacto" className="relative z-10 py-32 md:py-48 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="max-w-2xl mx-auto"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-6 block">
              Próximo Passo
            </span>
            <h2 className="text-4xl md:text-6xl font-medium text-foreground mb-4 leading-[0.95] tracking-[-0.03em]">
              Vamos construir algo
            </h2>
            <h2 className="text-4xl md:text-6xl font-medium leading-[0.95] tracking-[-0.03em] mb-8">
              <span className="font-serif italic text-muted-foreground">que importa.</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-10 leading-relaxed">
              Disponível para projectos freelance, consultoria técnica
              e colaborações de longo prazo.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <SeniorButton>Entrar em Contacto</SeniorButton>
              <SeniorButton variant="ghost">hello@dev.senior →</SeniorButton>
            </div>
          </motion.div>
        </Section>
      </div>

      {/* Footer */}
      <footer className="px-6 pb-8">
        <div className="max-w-6xl mx-auto border-t border-border/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-6">
              <span className="text-sm font-medium text-foreground flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                dev.senior
              </span>
              <span className="text-xs text-muted-foreground/40">
                © {new Date().getFullYear()}
              </span>
            </div>
            <div className="flex gap-8">
              {[
                { label: "GitHub", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "Twitter/X", href: "#" },
                { label: "Email", href: "#" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs text-muted-foreground/50 hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 text-[11px] font-mono text-muted-foreground/30 text-center md:text-right">
            Construído com precisão. Sem templates. Sem atalhos.
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterSection;
