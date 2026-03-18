import Section from "./Section";
import SeniorButton from "./SeniorButton";

const FooterSection = () => {
  return (
    <Section id="contacto" className="py-24 md:py-40">
      <div className="mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4 block">
          Próximo Passo
        </span>
        <h2 className="text-3xl md:text-5xl font-medium text-foreground mb-6 leading-tight max-w-2xl">
          Vamos construir algo{" "}
          <span className="text-muted">que importa.</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed">
          Disponível para projectos freelance, consultoria técnica e 
          colaborações de longo prazo.
        </p>
        <SeniorButton>Entrar em Contacto</SeniorButton>
      </div>

      <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <span className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} — Construído com precisão.
        </span>
        <div className="flex gap-6">
          {["GitHub", "LinkedIn", "Email"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default FooterSection;
