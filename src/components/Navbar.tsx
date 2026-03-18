import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-5"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <a href="#" className="text-sm font-medium text-foreground tracking-tight">
          dev.senior
        </a>
        <div className="flex gap-8">
          {[
            { label: "Projetos", href: "#projetos" },
            { label: "Sobre", href: "#sobre" },
            { label: "Contacto", href: "#contacto" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
