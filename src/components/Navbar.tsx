import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.85]);

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 50));
    return unsub;
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <motion.div
        className="absolute inset-0 backdrop-blur-xl border-b transition-colors duration-500"
        style={{
          opacity: bgOpacity,
          borderColor: scrolled ? "hsl(228 12% 14% / 0.6)" : "transparent",
          backgroundColor: "hsl(228 20% 6% / 0.8)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="#" className="text-sm font-medium text-foreground tracking-[-0.02em] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" />
          dev.senior
        </a>
        <div className="hidden md:flex gap-8 items-center">
          {[
            { label: "Projetos", href: "#projetos" },
            { label: "Sobre", href: "#sobre" },
            { label: "Contacto", href: "#contacto" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="text-[13px] font-medium text-primary-foreground bg-foreground/90 hover:bg-foreground px-4 py-2 rounded-full transition-all duration-300"
          >
            Falar Comigo
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
