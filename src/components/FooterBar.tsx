const FooterBar = () => {
  return (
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
              { label: "GitHub", href: "https://github.com" },
              { label: "LinkedIn", href: "https://linkedin.com" },
              { label: "Twitter/X", href: "https://x.com" },
              { label: "Email", href: "mailto:hello@dev.senior" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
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
  );
};

export default FooterBar;
