import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Projetos", href: "/#projetos" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Contacto", href: "/#contacto" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.85]);
  const location = useLocation();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 50));
    return unsub;
  }, [scrollY]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (location.pathname !== "/" && href.startsWith("/#")) {
      // Will navigate to / then scroll — handled by Index page
      return;
    }
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease }}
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
          <Link
            to="/"
            className="text-sm font-medium text-foreground tracking-[-0.02em] flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-accent" />
            dev.senior
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={(e) => {
                  if (location.pathname === "/") {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }
                }}
                className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/#contacto"
              onClick={(e) => {
                if (location.pathname === "/") {
                  e.preventDefault();
                  handleNavClick("/#contacto");
                }
              }}
              className="text-[13px] font-medium text-primary-foreground bg-foreground/90 hover:bg-foreground px-4 py-2 rounded-full transition-all duration-300"
            >
              Falar Comigo
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative z-50 w-10 h-10 flex items-center justify-center text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col items-start justify-center h-full px-8">
              {navLinks.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease }}
                >
                  <Link
                    to={item.href}
                    onClick={(e) => {
                      if (location.pathname === "/") {
                        e.preventDefault();
                      }
                      handleNavClick(item.href);
                    }}
                    className="text-4xl font-medium text-foreground hover:text-accent transition-colors py-4 block"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.3, ease }}
                className="mt-10 pt-8 border-t border-border/30 w-full"
              >
                <p className="text-sm text-muted-foreground mb-2">Contacto directo</p>
                <a href="mailto:hello@dev.senior" className="text-lg text-accent">
                  hello@dev.senior
                </a>
                <div className="flex gap-6 mt-6">
                  {["GitHub", "LinkedIn", "Twitter/X"].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="text-xs text-muted-foreground/50 hover:text-foreground transition-colors"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
